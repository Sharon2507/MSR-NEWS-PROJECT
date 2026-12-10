
import asyncio
import hashlib
import hmac
import secrets
import time

from app.core.config import SECRET_KEY


OTP_EXPIRY = 300
OTP_MAX_ATTEMPTS = 5
VERIFICATION_EXPIRY = 600

# Temporary in-memory storage for local development
otp_storage = {}
verification_storage = {}
lock = asyncio.Lock()


def generate_otp() -> str:
    return str(secrets.randbelow(900000) + 100000)


def hash_otp(otp: str) -> str:
    return hmac.new(
        SECRET_KEY.encode("utf-8"),
        otp.encode("utf-8"),
        hashlib.sha256
    ).hexdigest()


async def store_otp(mobile_number: str, otp: str) -> None:
    async with lock:
        otp_storage[mobile_number] = {
            "hash": hash_otp(otp),
            "expires_at": time.monotonic() + OTP_EXPIRY,
            "attempts": 0
        }

        # Reset previous verification
        verification_storage.pop(mobile_number, None)


async def verify_otp(mobile_number: str, otp: str) -> bool:
    async with lock:
        record = otp_storage.get(mobile_number)

        if not record:
            return False

        if time.monotonic() > record["expires_at"]:
            otp_storage.pop(mobile_number, None)
            return False

        record["attempts"] += 1

        submitted_hash = hash_otp(otp)

        if hmac.compare_digest(record["hash"], submitted_hash):
            otp_storage.pop(mobile_number, None)

            verification_storage[mobile_number] = (
                time.monotonic() + VERIFICATION_EXPIRY
            )

            return True

        if record["attempts"] >= OTP_MAX_ATTEMPTS:
            otp_storage.pop(mobile_number, None)

        return False


async def consume_mobile_verification(mobile_number: str) -> bool:
    async with lock:
        expiry = verification_storage.pop(mobile_number, None)

        if expiry is None:
            return False

        return time.monotonic() <= expiry
