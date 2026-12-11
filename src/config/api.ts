const configuredBackendOrigin = import.meta.env.VITE_API_BASE_URL
  ?.trim()
  .replace(/\/api\/?$/i, "")
  .replace(/\/+$/, "");

export const BACKEND_ORIGIN =
  import.meta.env.DEV
    ? configuredBackendOrigin || "http://localhost:5000"
    : "";

export const API_BASE_URL = `${BACKEND_ORIGIN}/api`;
