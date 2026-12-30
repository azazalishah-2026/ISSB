type DatabaseGuardEnvironment = {
  nodeEnv?: string;
  vercelEnv?: string;
  databaseUrl?: string;
};

export function requiresConfiguredDatabase({
  nodeEnv,
  vercelEnv,
  databaseUrl,
}: DatabaseGuardEnvironment): boolean {
  return nodeEnv === "production" && vercelEnv !== "preview" && !databaseUrl;
}

type AuthSecretGuardEnvironment = {
  nodeEnv?: string;
  vercelEnv?: string;
  authSecret?: string;
};

/**
 * Production sessions need a stable server-only signing secret shared by every
 * serverless instance. Preview may use its process-local fallback because its
 * database and sessions are isolated and ephemeral.
 */
export function requiresConfiguredAuthSecret({
  nodeEnv,
  vercelEnv,
  authSecret,
}: AuthSecretGuardEnvironment): boolean {
  return nodeEnv === "production" && vercelEnv !== "preview" && !authSecret?.trim();
}
