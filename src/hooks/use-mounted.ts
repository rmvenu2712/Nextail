import { useEffect, useState } from "react";

/**
 * Tracks whether the component has mounted on the client. Needed for any UI
 * that reads Zustand's `persist`-backed state (cart items, counts): the
 * server always renders the empty initial state, so consumers must wait for
 * this to flip true before trusting localStorage-derived values — otherwise
 * React logs a hydration mismatch the moment the persisted cart differs from
 * the server-rendered empty cart.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
