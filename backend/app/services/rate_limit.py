
import asyncio
import time


OTP_RATE_LIMIT = 5
OTP_RATE_WINDOW = 3600

# Temporary in-memory rate limiting for local development
rate_storage = {}
rate_lock = asyncio.Lock()


async def check_otp_rate_limit(mobile_number: str) -> bool:
    current_time = time.monotonic()

    async with rate_lock:
        record = rate_storage.get(mobile_number)

        if record is None or current_time >= record["expires_at"]:
            rate_storage[mobile_number] = {
                "count": 1,
                "expires_at": current_time + OTP_RATE_WINDOW
            }
            return True

        record["count"] += 1

        return record["count"] <= OTP_RATE_LIMIT
