
import { apiRequest } from './api';

// Get logged-in user's profile
export function getUserProfile() {
  return apiRequest('/users/profile', {
    method: 'GET',
  });
}

// Update user profile
export function updateUserProfile(userData) {
  return apiRequest('/users/profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
}

// Change password
export function changePassword(passwordData) {
  return apiRequest('/users/change-password', {
    method: 'POST',
    body: JSON.stringify({
      current_password: passwordData.current_password,
      new_password: passwordData.new_password,
      confirm_new_password: passwordData.confirm_new_password,
    }),
  });
}

// Forgot password
export function forgotPassword(email) {
  return apiRequest('/users/forgot-password', {
    method: 'POST',
    body: JSON.stringify({
      email,
    }),
  });
}

// Reset password
export function resetPassword(resetData) {
  return apiRequest('/users/reset-password', {
    method: 'POST',
    body: JSON.stringify({
      reset_token: resetData.reset_token,
      new_password: resetData.new_password,
      confirm_new_password: resetData.confirm_new_password,
    }),
  });
}
