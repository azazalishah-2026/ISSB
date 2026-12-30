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
  const application = applicationDatabaseUrl?.trim();
  if (dedicated && !application) {
    throw new Error("BETTER_AUTH_DATABASE_URL requires DATABASE_URL so auth and learner data share one database.");
  }
  return dedicated || application || undefined;
}
