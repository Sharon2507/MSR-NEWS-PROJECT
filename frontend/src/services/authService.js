
import { apiRequest } from './api';

// Send OTP to mobile number
export function sendOTP(mobile_number) {
  return apiRequest('/api/v1/auth/otp/send', {
    method: 'POST',
    body: JSON.stringify({
      mobile_number,
    }),
  });
}

// Verify OTP
export function verifyOTP(mobile_number, otp) {
  return apiRequest('/api/v1/auth/otp/verify', {
    method: 'POST',
    body: JSON.stringify({
      mobile_number,
      otp,
    }),
  });
}

// Register a new user
export function registerUser(userData) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      full_name: userData.full_name,
      mobile_number: userData.mobile_number,
      email: userData.email,
      password: userData.password,
      confirm_password: userData.confirm_password,
    }),
  });
}

// Login using email or mobile number
export function loginUser(identifier, password) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      identifier: identifier.trim(),
      password,
    }),
  });
}
