"use client";

import { useAuth } from "@clerk/nextjs";
import { useCallback } from "react";

/** Returns a function that resolves to the current Clerk session token (or null). */
export function useAuthToken() {
  const { getToken } = useAuth();
  return useCallback(async () => {
    try {
      return await getToken();
    } catch {
      return null;
    }
  }, [getToken]);
}
