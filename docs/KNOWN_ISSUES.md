# Known Issues and Verification Gaps

**Last updated:** 2026-12-30

1. Migration 0004 has not been cleared for Production. Vercel shows a Production-scoped sensitive `DATABASE_URL` whose comment says preview-only; resolve this target mismatch before any database operation. Provider-backed rehearsal, backup/restore and read-only migration history are outstanding.
2. Latest migration-chain CI is green, but it runs in-memory PGlite, not a real provider database.
3. Current-branch `issb-master-free` Preview is READY at `5c28c005de2474215c9b2d98f0291be557f7791a`; matching `issb-master-academy` Preview has no deployment yet due the Vercel build-rate limit. Preview SSO remains enabled. Authenticated desktop and Android QA are not complete.
4. Phone number is not collected at registration; profile phone is nullable.
5. Migrations do not currently evidence database RLS policies; application isolation relies on server middleware and scoped SQL.
6. PIQ reflection is persisted server-side. Scoped Clear saved notes and a versioned learner JSON export are implemented and CI-verified. Account-wide deletion is not exposed until FK/auth cascade and retention requirements are fully inventoried and rehearsed.
7. Current Affairs code exists but must remain disabled until migration/owner activation.
8. AI Coach requires a configured server-only xAI key, supports only limited writing feedback, and is capped at three reviews per day. Offline assistant is deterministic retrieval, not generative AI.
9. Course/admin screens are not a complete no-code CMS; no full media/PDF library or time-limited entitlement engine exists.
10. No full examination application tracker, verified deadline notification system or push/email preferences.
11. CSS is deliberately locked; no complete CSS course or essay studio is released.
12. No signed Android APK has been verified.
13. Some static GK source mappings exist, but the complete question-by-question claim/source audit remains open.
14. Previous visual non-verbal lesson work had intermediate Vercel build failures; corrected branch head CI #606 passed and its preview reached READY. The later migration-test commit also passed CI #607; documentation commit preview status must be checked separately.
