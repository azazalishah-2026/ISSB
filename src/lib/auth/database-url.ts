/**
 * Resolve Better Auth's server-only PostgreSQL connection.
 *
 * A dedicated BETTER_AUTH_DATABASE_URL allows auth tables to move to a
 * restricted database role independently of learner application queries.
 * Until that role is provisioned, preserve backwards compatibility by falling
 * back to DATABASE_URL. Empty values are treated as unset.
 */
export function resolveAuthDatabaseUrl(
  authDatabaseUrl: string | undefined,
  applicationDatabaseUrl: string | undefined,
): string | undefined {
  const dedicated = authDatabaseUrl?.trim();
  if (dedicated) return dedicated;
  const application = applicationDatabaseUrl?.trim();
  return application || undefined;
}
