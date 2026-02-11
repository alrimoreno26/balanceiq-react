/**
 * AuthStore - Global authentication state
 * 
 * Manages tokens and user data with cookie persistence integration
 */

import { create } from "zustand";
import { TokenCookie } from "../../core/auth/token-cookie";
import type { User } from "../../types/user.types";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  isLoadingProfile: boolean;

  hydrateFromCookie: () => void;
  setTokens: (accessToken: string, refreshToken: string, user?: User) => void;
  setUser: (user: User) => void;
  setLoadingProfile: (loading: boolean) => void;
  clear: () => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: TokenCookie.getAccess(),
  refreshToken: TokenCookie.getRefresh(),
  user: null,
  isLoadingProfile: false,

  hydrateFromCookie: () =>
    set({
      accessToken: TokenCookie.getAccess(),
      refreshToken: TokenCookie.getRefresh(),
    }),

  setTokens: (accessToken, refreshToken, user) => {
    TokenCookie.set(accessToken, refreshToken);
    // Keep existing user if not provided (e.g., during token refresh)
    set((state) => ({ 
      accessToken, 
      refreshToken, 
      user: user ?? state.user 
    }));
  },

  setUser: (user) => {
    set({ user });
  },

  setLoadingProfile: (loading) => {
    set({ isLoadingProfile: loading });
  },

  clear: () => {
    TokenCookie.clear();
    set({ accessToken: null, refreshToken: null, user: null, isLoadingProfile: false });
  },

  isAuthenticated: () => Boolean(get().accessToken),
}));
