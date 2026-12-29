export function requiresConfiguredDatabase({ nodeEnv, vercelEnv, databaseUrl }) {
  return nodeEnv === "production" && vercelEnv !== "preview" && !databaseUrl;
}
