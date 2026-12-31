export type DatabaseConstraintFailure = {
  code?: unknown;
  constraint?: unknown;
};

/** True only for the case-insensitive profile username unique index. */
export function isProfileUsernameConflict(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const candidate = error as DatabaseConstraintFailure;
  return candidate.code === "23505" &&
    candidate.constraint === "profiles_username_lower_uidx";
}
