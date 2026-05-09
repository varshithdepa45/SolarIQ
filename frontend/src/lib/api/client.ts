/**
 * Backend HTTP client. Auth is injected per-request from Clerk.
 *
 * Usage in a client component:
 *   const { getToken } = useAuth();
 *   const token = await getToken();
 *   const data = await api.get("/rooftop/123", token);
 */
import axios, { AxiosError } from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const http = axios.create({
  baseURL: `${baseURL}/api/v1`,
  timeout: 30_000,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.response.use(
  (r) => r,
  (error: AxiosError) => {
    // Centralised error logging hook — wire to Sentry / logger here.
    return Promise.reject(error);
  },
);

const withAuth = (token?: string | null) =>
  token ? { headers: { Authorization: `Bearer ${token}` } } : {};

export const api = {
  get: <T>(path: string, token?: string | null) =>
    http.get<T>(path, withAuth(token)).then((r) => r.data),

  post: <T>(path: string, body?: unknown, token?: string | null) =>
    http.post<T>(path, body, withAuth(token)).then((r) => r.data),

  put: <T>(path: string, body?: unknown, token?: string | null) =>
    http.put<T>(path, body, withAuth(token)).then((r) => r.data),

  delete: <T>(path: string, token?: string | null) =>
    http.delete<T>(path, withAuth(token)).then((r) => r.data),

  upload: <T>(path: string, formData: FormData, token?: string | null) =>
    http
      .post<T>(path, formData, {
        ...withAuth(token),
        headers: { ...withAuth(token).headers, "Content-Type": "multipart/form-data" },
      })
      .then((r) => r.data),
};
