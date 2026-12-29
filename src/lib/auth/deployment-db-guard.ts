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
