export function validUsername(raw: string): string | null {
  const value = raw.trim();
  if (!/^[A-Za-z][A-Za-z0-9_]{2,19}$/.test(value)) return null;
  return value;
}

export function validPassword(raw: string): string | null {
  if (raw.length < 8 || raw.length > 128) return null;
  if (!/[A-Za-z]/.test(raw) || !/\d/.test(raw)) return null;
  return raw;
}
