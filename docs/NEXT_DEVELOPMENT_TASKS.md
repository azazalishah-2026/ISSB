# Next Development Tasks — Strict Priority

## P0 — Migration 0004 and release safety
- [x] Audit migrations 0001–0004 without editing protected files.
- [x] Add isolated PGlite test for 0004 safe default and idempotence.
- [x] Add full ordered 0001–0004 PGlite chain test with sample learner data preservation.
- [x] CI #607 passed tests, typecheck, build and PGlite asset check.
- [ ] Obtain read-only evidence of Production database target and `_migrations` history.
- [ ] Provider-backed disposable DB rehearsal, including sync retries/concurrency.
- [ ] Backup and restore evidence.
- [ ] Explicit owner approval before production execution.
- [ ] Apply 0004 only after all preceding gates; keep Current Affairs disabled until owner activation.

## P1 — Existing ISSB quality and release gates
- [ ] Fix and verify remaining Study Plan concurrent toggle rollback behavior.
- [ ] Complete Practice Centre, course, PIQ, account and dashboard error/loading-state QA.
- [ ] Audit every ISSB lesson/question answer and source claim.
- [ ] Add topic-level performance, incorrect-question retry and visual item review.
- [ ] Complete authenticated desktop and Android viewport QA.

## P2 — Identity/security
- [ ] Confirm Production auth mode read-only.
- [ ] Design phone collection, normalisation, verification and uniqueness without breaking legacy nullable rows.
- [ ] Add data deletion/export controls and PIQ retention/privacy alignment.
- [ ] Evaluate RLS and provider database roles; implement only after integration tests.

## P3 — Product expansion after Phase 1
- [ ] Brand transition and accessible design system.
- [ ] Complete ISSB modules and biodata workspace.
- [ ] Full course CMS and entitlements.
- [ ] CSS only after ISSB release gate.
- [ ] Other exams, knowledge library, PDF/media, alerts/tracker and grounded AI.

Do not start P2/P3 work while P0 migration safety is blocked unless it directly reduces a P0 risk.
