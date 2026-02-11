/**
 * useAuthBootstrap - Bootstrap authentication state on app mount
 * 
 * Hydrates store from cookies and fetches user profile if tokens exist
 */

import { useEffect, useRef } from "react";
import { useAuthStore } from "./auth.store";
import { AuthService } from "./auth.service";

export function useAuthBootstrap() {
  const hasBootstrapped = useRef(false);

  useEffect(() => {
    // Prevent double execution (React StrictMode in dev)
    if (hasBootstrapped.current) return;
    hasBootstrapped.current = true;

    const bootstrap = async () => {
      const { hydrateFromCookie, isAuthenticated, setUser, setLoadingProfile, clear } = useAuthStore.getState();
      
      // First, hydrate tokens from cookies
      hydrateFromCookie();
      
      // Check if authenticated after hydration
      if (isAuthenticated()) {
        setLoadingProfile(true);
        try {
          const user = await AuthService.getProfile();
          setUser(user);
        } catch (error) {
          // If profile fetch fails, clear everything (invalid token)
          console.error('Failed to fetch user profile:', error);
          clear();
        } finally {
          setLoadingProfile(false);
        }
      }
    };

    bootstrap();
  }, []);
}
