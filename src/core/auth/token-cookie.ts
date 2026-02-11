/**
 * TokenCookie - Cookie management for auth tokens
 * 
 * Handles secure storage of access/refresh tokens using js-cookie
 */

import Cookies from "js-cookie";

const ACCESS = "access_token";
const REFRESH = "refresh_token";

const cookieOpts = {
  secure: import.meta.env.PROD, // Only HTTPS in production
  sameSite: "strict" as const,
  path: "/",
};

export const TokenCookie = {
  getAccess() {
    return Cookies.get(ACCESS) ?? null;
  },
  
  getRefresh() {
    return Cookies.get(REFRESH) ?? null;
  },
  
  set(accessToken: string, refreshToken: string) {
    // Optional: Set expiration
    // Cookies.set(ACCESS, accessToken, { ...cookieOpts, expires: 1/24 }); // 1 hour
    // Cookies.set(REFRESH, refreshToken, { ...cookieOpts, expires: 7 }); // 7 days
    Cookies.set(ACCESS, accessToken, cookieOpts);
    Cookies.set(REFRESH, refreshToken, cookieOpts);
  },
  
  clear() {
    Cookies.remove(ACCESS, { path: "/" });
    Cookies.remove(REFRESH, { path: "/" });
  },
};
