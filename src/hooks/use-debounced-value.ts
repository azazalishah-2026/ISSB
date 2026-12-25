import { useEffect, useState } from "react";

/**
 * Delay consumers of rapidly changing input until it has remained unchanged
 * for the requested interval. The timeout is cleaned up on every value change
 * and when the component unmounts.
 */
export function useDebouncedValue<T>(value: T, delayMs = 180): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = setTimeout(() => setDebouncedValue(value), Math.max(0, delayMs));
    return () => clearTimeout(timeoutId);
  }, [value, delayMs]);

  return debouncedValue;
}
