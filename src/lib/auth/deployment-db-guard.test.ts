import test from "node:test";
import assert from "node:assert/strict";
import { requiresConfiguredAuthSecret, requiresConfiguredDatabase } from "./deployment-db-guard.ts";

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
