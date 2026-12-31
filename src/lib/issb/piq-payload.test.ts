import test from "node:test";
import assert from "node:assert/strict";
import { parsePiqPayload } from "./piq-payload.ts";

test("parses a valid string-field PIQ object", () => {
  assert.deepEqual(parsePiqPayload('{"education":"Science","motivation":"To serve"}'), {
    education: "Science", motivation: "To serve",
  });
});

test("rejects malformed, array and primitive payloads without throwing", () => {
  assert.deepEqual(parsePiqPayload("{broken"), {});
  assert.deepEqual(parsePiqPayload('["not","an object"]'), {});
  assert.deepEqual(parsePiqPayload('"text"'), {});
  assert.deepEqual(parsePiqPayload("null"), {});
});

test("ignores non-string fields rather than binding unexpected shapes to text inputs", () => {
  assert.deepEqual(parsePiqPayload('{"education":"Science","count":4,"nested":{"x":1},"empty":null}'), {
    education: "Science",
  });
});
