# ISSB 7-Day Delivery Plan — Master Prompt Execution

**Target:** 3 focused build days + 4 full verification days. This is an execution target, not a promise that external provider approvals, Preview access or Vercel quota limits can be bypassed.

## Operating rules
1. Work in batches of related tasks; do not stop after one small change when dependent work can be completed safely in the same batch.
2. Do not repeat completed tasks. Check the roadmap and current code before starting each work package.
3. Every code batch must include tests, typecheck/build where practical, a CI run, and an evidence update.
4. Preserve existing learner data and current functionality. No Production schema, auth, roles, grants, RLS, secrets, learner records or migration changes without the required approval and release gates.
5. No PR merge or Production push without explicit approval. Do not weaken Preview SSO or Production security to make QA easier.
6. CSS stays locked until the ISSB release gate passes. Keep the existing 564-question bank and its original/source-backed content; extend only where coverage is missing.
7. Batch deployments to avoid the Vercel daily deployment cap. A successful build is not the same as authenticated learner QA.

## Day 1 — Core ISSB completion batch (work packages 1–10)
- [ ] 1. Re-inventory all learner-facing routes and compare them with the Master Prompt scope.
- [ ] 2. Build a route-to-requirement matrix so no requested module is omitted.
- [ ] 3. Finish Practice Centre loading, empty, error and retry states.
- [ ] 4. Finish course catalogue, course detail and enrolment state handling.
- [ ] 5. Finish PIQ/biodata save, edit, validation and recovery flows.
- [ ] 6. Finish profile/account validation and safe error messages.
- [ ] 7. Finish dashboard progress, recent activity and empty states.
- [ ] 8. Add topic-level practice performance and incorrect-question retry.
- [ ] 9. Add visual review of answered practice items and explanations.
- [ ] 10. Audit all 564 MCQs for duplicate IDs/stems, answer-key integrity, explanation quality and source coverage; fix only verified defects.

## Day 2 — Learning depth and account workflows (work packages 11–20)
- [ ] 11. Complete English grammar, vocabulary and comprehension coverage gaps.
- [ ] 12. Complete quantitative aptitude topic coverage and worked explanations.
- [ ] 13. Complete verbal intelligence coverage and difficulty balance.
- [ ] 14. Complete non-verbal intelligence explanations and practice review.
- [ ] 15. Complete General Knowledge and Pakistan Studies coverage gaps with dated/official sources where facts change.
- [ ] 16. Complete Science and ICT source/answer audit.
- [ ] 17. Finish study plan scheduling, check-ins and progress recovery edge cases.
- [ ] 18. Finish mistake notebook and spaced-revision workflows.
- [ ] 19. Finish communication, group discussion and interview preparation navigation and progress.
- [ ] 20. Finish Current Affairs archive/search/date/source presentation; keep sync cron-only and disabled unless explicitly activated.

## Day 3 — Product integration and release-candidate batch (work packages 21–30)
- [ ] 21. Complete end-to-end navigation across dashboard, practice, courses, study library and account.
- [ ] 22. Complete learner-facing responsive layouts for small Android, tablet and desktop widths.
- [ ] 23. Complete accessibility pass: keyboard navigation, labels, focus, contrast and semantic headings.
- [ ] 24. Complete all route-level loading, empty, success and failure states.
- [ ] 25. Complete account recovery, sign-out and session-expiry user experience in code.
- [ ] 26. Complete course entitlement and suspended-account behavior review.
- [ ] 27. Complete feedback and learner support submission flow.
- [ ] 28. Complete offline/local-search capability messaging so it is never presented as generative AI.
- [~] 29. Privacy and learner-data handling documentation now covers export scope, API limits, local records and deletion gates; full content-provenance audit remains open.
- [ ] 30. Freeze release-candidate scope, run full CI, review changed files, update release notes and prepare one consolidated Preview deployment.

## Day 4 — Functional regression testing (work packages 31–35)
- [ ] 31. Test every route as unauthenticated, authenticated learner and authorized owner/admin where access is available.
- [ ] 32. Test registration/sign-in, logout, session refresh/expiry and account recovery.
- [ ] 33. Test practice selection, answer submission, scoring, review, retry and saved history.
- [ ] 34. Test courses, enrolment, progress, study plans, check-ins and mistake revision.
- [ ] 35. Test PIQ, profile, feedback and Current Affairs read flows without changing real learner records.

## Day 5 — Security and data integrity testing (work packages 36–40)
- [ ] 36. Run repository-wide server-function and data-access inventory; close unexplained paths.
- [ ] 37. Run disposable-provider transaction/RLS harness with synthetic users when an isolated test URL and provider permissions are available.
- [ ] 38. Verify auth/learner/admin/cron/migration role separation; keep blocked if provider-admin role provisioning is unavailable.
- [ ] 39. Verify migration 0001–0004 ordered application, repeatability and learner-data preservation on disposable data.
- [~] 40. PIQ clear, learner JSON export and account-switch isolation are implemented and CI-verified; account-wide deletion remains blocked by FK/auth cascade and retention inventory. Audit-log and ownership review remains open.

## Day 6 — Device, performance and operational testing (work packages 41–45)
- [ ] 41. Complete authenticated Android viewport QA on real app routes.
- [ ] 42. Complete desktop/tablet browser QA and cross-browser smoke checks.
- [ ] 43. Measure key route loading, client errors, server errors and database query hotspots.
- [ ] 44. Test network interruption, retry, stale session, empty data and slow API behavior.
- [ ] 45. Verify backups/PITR documentation and rehearse recovery only on a non-production dataset.

## Day 7 — Final release gate (work packages 46–50)
- [ ] 46. Resolve all P0/P1 defects and rerun focused regression suites.
- [ ] 47. Run final tests, typecheck, production build, PGlite asset check and inspect every CI job.
- [~] 48. Safe authenticated QA access is still blocked: Preview SSO remains enabled and current Vercel Preview builds are rate-limited. Do not weaken SSO; obtain a supported QA access path.
- [ ] 49. Review migration, role, RLS, cron, environment and rollback evidence with the owner; Production changes remain approval-gated.
- [ ] 50. Publish a release-readiness report: completed scope, known limitations, test evidence, Preview/Production URLs and explicit go/no-go decision.

## External blockers that must not be disguised as completed work
- Preview SSO currently blocks unauthenticated browser QA; a safe authenticated test path is still needed.
- Vercel reported the free daily deployment limit (more than 100 deployments in 24 hours). Batch deployments and do not waste quota on documentation-only commits.
- The provider rejected role grants with the error restricted superuser cannot grant or revoke privileges; dedicated auth/learner/admin/cron roles cannot be claimed as active.
- The live provider-backed app harness needs an isolated PostgreSQL URL. Production must never be used as a test database.
- Migration 0004 is pending on the candidate Production database and requires explicit owner approval after all gates. Do not apply it as part of routine development.
- PR #8 remains draft/unmerged. No merge or Production deployment without explicit approval.

## Completion reporting
- Report the overall Master Prompt percentage only when supported by completed scope, not by number of commits or checklist items.
- Keep separate counts for: implemented, locally tested, CI-verified, Preview-tested, authenticated-QA-tested and Production-approved.
- A deployment marked READY proves build/deploy readiness only; it does not prove learner access or full app correctness.
- When blocked, record the exact blocker, attempted safe path and next prerequisite. Never silently mark it done.
