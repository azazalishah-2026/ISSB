/**
 * Resolve optional least-privilege runtime URLs without allowing a role pool
 * to point at a different database. Dedicated URLs are server-only environment
 * values and remain inactive until provider roles have been provisioned.
 */
export function resolveRoleDatabaseUrl(
  roleDatabaseUrl: string | undefined,
  applicationDatabaseUrl: string | undefined,
  environmentName: string,
): string | undefined {
  const roleUrl = roleDatabaseUrl?.trim();
  const appUrl = applicationDatabaseUrl?.trim();
  if (!roleUrl) return appUrl || undefined;
  if (!appUrl) {
    throw new Error(`${environmentName} requires DATABASE_URL to identify the application database.`);
  }

  let role: URL;
  let app: URL;
  try {
    role = new URL(roleUrl);
    app = new URL(appUrl);
  } catch {
    throw new Error(`${environmentName} must be a valid PostgreSQL connection URL.`);
  }
  if (!["postgres:", "postgresql:"].includes(role.protocol) || !["postgres:", "postgresql:"].includes(app.protocol)) {
    throw new Error(`${environmentName} must use a PostgreSQL connection URL.`);
  }

  const endpoint = (url: URL) => ({
    host: url.hostname.toLowerCase(),
    port: url.port || "5432",
    database: decodeURIComponent(url.pathname.replace(/^\//, "")),
  });
  const roleEndpoint = endpoint(role);
  const appEndpoint = endpoint(app);
  if (
    roleEndpoint.host !== appEndpoint.host ||
    roleEndpoint.port !== appEndpoint.port ||
    roleEndpoint.database !== appEndpoint.database
  ) {
    throw new Error(`${environmentName} must target the same PostgreSQL host, port and database as DATABASE_URL.`);
  }
  return roleUrl;
}
