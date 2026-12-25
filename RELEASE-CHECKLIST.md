# ISSB Master — release checklist

## Before a preview deploy

- [ ] Complete `npm ci` successfully.
- [ ] Pass all `npm test` suites.
- [ ] Pass `npm run typecheck` and `npm run lint`.
- [ ] Pass `npm run build` with no production `DATABASE_URL` until migration review is complete.
- [ ] Confirm `VITE_AUTH_ENABLED` is not `false` for the deployed app.
- [ ] Configure a non-production Neon branch and take a snapshot.
- [ ] Review and apply migration `0003_academy_accounts_courses.sql` explicitly on that branch (the build no longer applies migrations).
- [ ] Verify email/password signup, unique usernames, sign-in, sign-out and account changes.
- [ ] Verify course enrolment, owner assignment, progress persistence and feature locks.
- [ ] Verify owner and support permissions with separate test accounts.
- [ ] Test mobile widths, keyboard navigation, error states and reduced-motion settings.

## Before public launch

- [ ] Configure email verification and reset email delivery.
- [ ] Add the owner's exact Better Auth user ID to `ISSB_OWNER_USER_IDS` (server-only).
- [ ] Configure production Neon and verify backups/restore procedure.
- [ ] Add optional `XAI_API_KEY` only if the AI coach is intentionally enabled.
- [ ] Confirm no ad scripts, payment collection, auto-billing or paid tiers are enabled.
- [ ] Review course facts and current-affairs references for freshness.
- [ ] Complete a final browser smoke test and inspect Vercel build/runtime logs.
