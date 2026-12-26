import { Buffer } from "node:buffer";

export type CurrentAffairsCursor = { timestamp: string; id: number };

export function decodeCurrentAffairsCursor(value: string | null): CurrentAffairsCursor | null {
  if (!value || value.length > 500) return null;
  try {
    const parsed = JSON.parse(Buffer.from(value, "base64url").toString("utf8")) as Partial<CurrentAffairsCursor>;
    if (typeof parsed.timestamp !== "string" || !Number.isFinite(Date.parse(parsed.timestamp))) return null;
    if (typeof parsed.id !== "number" || !Number.isSafeInteger(parsed.id) || parsed.id < 1) return null;
    return { timestamp: new Date(parsed.timestamp).toISOString(), id: parsed.id };
  } catch {
    return null;
  }
}

export function encodeCurrentAffairsCursor(timestamp: string, id: number): string {
  return Buffer.from(JSON.stringify({ timestamp, id }), "utf8").toString("base64url");
}
