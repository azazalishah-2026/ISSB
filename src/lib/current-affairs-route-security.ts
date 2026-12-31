import { timingSafeEqual } from "node:crypto";

export function matchesCronSecret(header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  const received = Buffer.from(header);
  const expected = Buffer.from(`Bearer ${secret}`);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export function currentAffairsSyncEnvEnabled(value: string | undefined): boolean {
  return value?.trim() === "true";
}
