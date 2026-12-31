import assert from "node:assert/strict";
import test from "node:test";
import { isProfileUsernameConflict } from "./username-constraint";

test("recognises the case-insensitive profile username unique-index conflict", () => {
  assert.equal(isProfileUsernameConflict({
    code: "23505",
    constraint: "profiles_username_lower_uidx",
  }), true);
});

test("does not translate unrelated database constraint failures", () => {
  assert.equal(isProfileUsernameConflict({
    code: "23505",
    constraint: "profiles_email_lower_uidx",
  }), false);
  assert.equal(isProfileUsernameConflict({
    code: "23503",
    constraint: "profiles_username_lower_uidx",
  }), false);
  assert.equal(isProfileUsernameConflict(new Error("database unavailable")), false);
  assert.equal(isProfileUsernameConflict(null), false);
});


test("case-insensitive username index prevents concurrent duplicate profile saves", async () => {
  const { PGlite } = await import("@electric-sql/pglite");
  const database = new PGlite();
  try {
    await database.exec(`
      create table profiles (user_id text primary key, username text not null);
      create unique index profiles_username_lower_uidx on profiles (lower(username));
    `);

    const save = (userId: string, username: string) =>
      database.transaction(async (tx) => {
        await tx.query(
          "insert into profiles (user_id, username) values ($1, $2)",
          [userId, username],
        );
      });

    const results = await Promise.allSettled([
      save("learner-a", "CandidateOne"),
      save("learner-b", "candidateone"),
    ]);
    const successful = results.filter((result) => result.status === "fulfilled");
    const rejected = results.filter((result) => result.status === "rejected");

    assert.equal(successful.length, 1);
    assert.equal(rejected.length, 1);
    if (rejected[0].status !== "rejected") throw new Error("Expected one unique-index rejection");
    assert.equal(isProfileUsernameConflict(rejected[0].reason), true);
  } finally {
    await database.close();
  }
});
