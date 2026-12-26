import assert from "node:assert/strict";
import test from "node:test";
import {
  answerOfflineQuestion,
  getOfflineTopicCount,
  OFFLINE_CHAT_TTL_MS,
  pruneOfflineChat,
} from "./offline-study.ts";

test("offline assistant retrieves a Pakistan history answer with references", () => {
  const result = answerOfflineQuestion("When was the Lahore Resolution adopted?");
  assert.match(result.answer, /23 March 1940/u);
  assert.ok(result.references.length > 0);
});

test("offline assistant uses recent topic context for a short follow-up", () => {
  const first = answerOfflineQuestion("Tell me about Pakistan's 1973 Constitution");
  assert.match(first.answer, /1973/u);
  const followUp = answerOfflineQuestion("When was it promulgated?", "Pakistan 1973 Constitution");
  assert.equal(followUp.usedPreviousContext, true);
  assert.match(followUp.answer, /14 August 1973/u);
});

test("offline assistant does not invent an answer outside its local corpus", () => {
  const result = answerOfflineQuestion("Explain the winner of a future event on Mars");
  assert.equal(result.references.length, 0);
  assert.match(result.answer, /could not find a confident match/u);
});

test("offline topic count includes the Pakistan history collection", () => {
  assert.ok(getOfflineTopicCount() >= 2);
});

test("chat history older than 30 days is removed", () => {
  const now = 2_000_000_000_000;
  const messages = [
    { id: "recent", role: "user" as const, text: "Pakistan", createdAt: now - 1000 },
    { id: "expired", role: "assistant" as const, text: "History", createdAt: now - OFFLINE_CHAT_TTL_MS - 1 },
    { id: "future", role: "user" as const, text: "Future", createdAt: now + 1000 },
  ];
  assert.deepEqual(pruneOfflineChat(messages, now).map((item) => item.id), ["recent"]);
});
