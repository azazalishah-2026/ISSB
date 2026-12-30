import test from "node:test";
import assert from "node:assert/strict";
import { requiresConfiguredAuthSecret, requiresConfiguredDatabase } from "./deployment-db-guard.ts";
import { resolveAuthDatabaseUrl } from "./database-url.ts";

test("Vercel Preview may use its isolated PGLite database", () => {
  assert.equal(
    requiresConfiguredDatabase({ nodeEnv: "production", vercelEnv: "preview", databaseUrl: undefined }),
    false,
  );
});

test("Vercel Production requires PostgreSQL", () => {
  assert.equal(
    requiresConfiguredDatabase({ nodeEnv: "production", vercelEnv: "production", databaseUrl: undefined }),
    true,
  );
});

test("non-Vercel production requires PostgreSQL", () => {
  assert.equal(
    requiresConfiguredDatabase({ nodeEnv: "production", vercelEnv: undefined, databaseUrl: undefined }),
    true,
  );
});

test("configured PostgreSQL is accepted in every environment", () => {
  assert.equal(
    requiresConfiguredDatabase({ nodeEnv: "production", vercelEnv: "production", databaseUrl: "postgres://configured" }),
    false,
  );
});

test("Vercel Preview may use an isolated process-local auth secret", () => {
  assert.equal(
    requiresConfiguredAuthSecret({ nodeEnv: "production", vercelEnv: "preview", authSecret: undefined }),
    false,
  );
});

test("Vercel Production requires a stable Better Auth secret", () => {
  assert.equal(
    requiresConfiguredAuthSecret({ nodeEnv: "production", vercelEnv: "production", authSecret: undefined }),
    true,
  );
});

test("non-Vercel production requires a stable Better Auth secret", () => {
  assert.equal(
    requiresConfiguredAuthSecret({ nodeEnv: "production", vercelEnv: undefined, authSecret: "   " }),
    true,
  );
});

test("a configured Better Auth secret is accepted in production", () => {
  assert.equal(
    requiresConfiguredAuthSecret({ nodeEnv: "production", vercelEnv: "production", authSecret: "configured-secret" }),
    false,
  );
});

test("development may use the local auth-secret fallback", () => {
  assert.equal(
    requiresConfiguredAuthSecret({ nodeEnv: "development", vercelEnv: undefined, authSecret: undefined }),
    false,
  );
});

test("dedicated Better Auth database URL takes precedence over the learner DB URL", () => {
  assert.equal(
    resolveAuthDatabaseUrl("postgres://auth-role", "postgres://learner-role"),
    "postgres://auth-role",
  );
});

test("Better Auth keeps backwards compatibility when no dedicated URL is configured", () => {
  assert.equal(resolveAuthDatabaseUrl(undefined, "postgres://application"), "postgres://application");
  assert.equal(resolveAuthDatabaseUrl("   ", " postgres://application "), "postgres://application");
});

test("a dedicated Better Auth URL cannot split auth from an embedded learner database", () => {
  assert.throws(
    () => resolveAuthDatabaseUrl("postgres://auth-role", undefined),
    /BETTER_AUTH_DATABASE_URL requires DATABASE_URL/,
  );
});

test("Better Auth uses PGlite when neither PostgreSQL URL is configured", () => {
  assert.equal(resolveAuthDatabaseUrl(undefined, undefined), undefined);
  assert.equal(resolveAuthDatabaseUrl("  ", "  "), undefined);
});
