/**
 * Centralized API configuration for the HMS Frontend
 * This ensures consistency across all files and makes updating URLs easy.
 */

export const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: `${BASE_URL}/api/auth/signup`,
    LOGIN: `${BASE_URL}/api/auth/login`,
    RESET_PASSWORD: `${BASE_URL}/api/auth/reset-password`,
  },
  ADMIN: {
    PENDING: `${BASE_URL}/api/admin/pending`,
    ALL: `${BASE_URL}/api/admin/all`,
    UPDATE_STATUS: `${BASE_URL}/api/admin/update-status`,
    STATS: `${BASE_URL}/api/admin/stats`,
    DELETE: `${BASE_URL}/api/admin/delete-user`,
  },
  SETTINGS: {
    GET: `${BASE_URL}/api/settings`,
    UPDATE: `${BASE_URL}/api/settings/update`,
  },
  HEALTH: `${BASE_URL}/health`,
};

export default BASE_URL;
