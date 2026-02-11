/**
 * API Client Configuration
 * 
 * Exports two axios instances:
 * - apiPublic: for public endpoints (login, etc.)
 * - api: for authenticated requests with auto token injection & refresh
 */

import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../../features/auth/auth.store";
import { attachRefreshInterceptor } from "./auth-refresh";

const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

export const apiPublic = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
});

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30_000,
});

// Inject Authorization: Bearer <access>
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = useAuthStore.getState().accessToken;
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError) => Promise.reject(err)
);

// Auto refresh on 401
attachRefreshInterceptor(api);

export type ApiError = AxiosError<{ message?: string; code?: string }>;
