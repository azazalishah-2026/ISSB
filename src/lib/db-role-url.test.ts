import assert from "node:assert/strict";
import test from "node:test";
import { resolveRoleDatabaseUrl } from "./db-role-url.ts";

const app = "postgresql://app:secret@db.example.com:5432/academy";
const admin = "postgresql://admin:secret@db.example.com:5432/academy";

test("role URL falls back to the application URL when not configured", () => {
  assert.equal(resolveRoleDatabaseUrl(undefined, app, "ISSB_ADMIN_DATABASE_URL"), app);
  assert.equal(resolveRoleDatabaseUrl("   ", app, "ISSB_ADMIN_DATABASE_URL"), app);
});

test("role URL accepts a distinct credential for the same database endpoint", () => {
  assert.equal(resolveRoleDatabaseUrl(admin, app, "ISSB_ADMIN_DATABASE_URL"), admin);
});

test("role URL rejects a different database, host or port", () => {
  for (const url of [
    "postgresql://admin:secret@other.example.com:5432/academy",
    "postgresql://admin:secret@db.example.com:6432/academy",
    "postgresql://admin:secret@db.example.com:5432/other",
  ]) {
    assert.throws(
      () => resolveRoleDatabaseUrl(url, app, "ISSB_ADMIN_DATABASE_URL"),
      /same PostgreSQL host, port and database/i,
    );
  }
});

test("role URL fails closed when DATABASE_URL is missing", () => {
  assert.throws(
    () => resolveRoleDatabaseUrl(admin, undefined, "ISSB_ADMIN_DATABASE_URL"),
    /requires DATABASE_URL/i,
  );
});

test("role URL rejects malformed and non-PostgreSQL URLs", () => {
  assert.throws(
    () => resolveRoleDatabaseUrl("not-a-url", app, "ISSB_ADMIN_DATABASE_URL"),
    /valid PostgreSQL connection URL/i,
  );
  assert.throws(
    () => resolveRoleDatabaseUrl("https://db.example.com/academy", app, "ISSB_ADMIN_DATABASE_URL"),
    /must use a PostgreSQL connection URL/i,
  );
});
