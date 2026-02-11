/**
 * Auth Refresh Interceptor
 * 
 * Automatically refreshes access token on 401 responses
 * Queues failed requests and retries them with new token
 */

import type { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../../features/auth/auth.store";
import { AuthService } from "../../features/auth/auth.service";

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let isRefreshing = false;
let queue: Array<(newToken: string | null) => void> = [];

function flushQueue(newToken: string | null) {
  queue.forEach((cb) => cb(newToken));
  queue = [];
}

export function attachRefreshInterceptor(api: AxiosInstance) {
  api.interceptors.response.use(
    (r) => r,
    async (error: AxiosError) => {
      const status = error.response?.status;
      const original = error.config as RetriableConfig | undefined;

      if (!original || status !== 401) return Promise.reject(error);
      if (original._retry) return Promise.reject(error);
      original._retry = true;

      const { refreshToken, setTokens, clear } = useAuthStore.getState();
      if (!refreshToken) {
        clear();
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push((newToken) => {
            if (!newToken) return reject(error);
            original.headers = original.headers ?? {};
            original.headers.Authorization = `Bearer ${newToken}`;
            resolve(api(original));
          });
        });
      }

      isRefreshing = true;

      try {
        const refreshed = await AuthService.refresh(refreshToken);

        const newAccess = refreshed.accessToken;
        const newRefresh = refreshed.refreshToken ?? refreshToken;

        setTokens(newAccess, newRefresh); // Update cookies + store
        flushQueue(newAccess);

        original.headers = original.headers ?? {};
        original.headers.Authorization = `Bearer ${newAccess}`;

        return api(original);
      } catch (refreshErr) {
        flushQueue(null);
        clear(); // Clear cookies + store
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }
  );
}
