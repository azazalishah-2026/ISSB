function entries(value: string | undefined): Set<string> {
  return new Set((value ?? "").split(",").map((part) => part.trim()).filter(Boolean));
}

/** Privileged identities are configured by exact, server-only auth user IDs. */
export function isConfiguredOwner(
  userId: string,
  configuredIds = process.env.ISSB_OWNER_USER_IDS ?? "",
): boolean {
  if (!userId || userId.length > 200) return false;
  return entries(configuredIds).has(userId);
}

/** Admins are allowlisted separately; owners inherit admin capabilities. */
export function isConfiguredAdmin(
  userId: string,
  configuredIds = process.env.ISSB_ADMIN_USER_IDS ?? "",
  ownerIds = process.env.ISSB_OWNER_USER_IDS ?? "",
): boolean {
  if (!userId || userId.length > 200) return false;
  return entries(configuredIds).has(userId) || isConfiguredOwner(userId, ownerIds);
}
