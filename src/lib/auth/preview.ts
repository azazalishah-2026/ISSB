/**
 * Hosts permitted for the local/preview dynamic Better Auth base URL.
 * No shared OAuth client credentials are embedded in the application.
 */
export const GROK_ISSUER_DEFAULT = "https://auth.grok.me";
export const PREVIEW_ALLOWED_HOSTS = ["*.grok-sandbox.com"] as const;
