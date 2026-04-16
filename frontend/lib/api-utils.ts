/**
 * Common API configuration and utilities.
 */

export const getCommonHeaders = (token?: string) => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    // Ngrok skip header for local testing/development environments
    "ngrok-skip-browser-warning": "true",
  };

  if (token) {
    headers["Authorization"] = token;
  }

  return headers;
};
