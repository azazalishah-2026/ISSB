# ISSB Master — All-in-One Free Academy

A mobile-first ISSB preparation workspace built with React 19, TanStack Start, TypeScript, Tailwind CSS, Better Auth and PostgreSQL. The app is designed around original educational notes and practice activities—not copied guidebook pages or an official selection prediction.

## Included learner features

- Email/password accounts with a real name and a unique username.
- Dashboard, practice centre, reasoning drills, WAT/TAT/SRT/SCT writing practice, interview prompts and mock activities.
- Searchable knowledge atlas: countries and capitals, oceans/seas/waterways, Pakistan affairs, world geography, international organisations, everyday science, Islamiyat study notes, and English/mathematics.
- Structured free courses, individual course assignment, lesson completion, and per-account 7/14/30-day study plans.
- Progress reports, personal reflection notes, privacy-aware activity journal, and in-app feedback.
- Owner console for account suspension/restoration, course publishing and one-user course assignment, section locks, feedback review and audit log.
- Owner-only API/integration status page. Secret values are never returned to the browser.

## Free-by-default policy

The included build has no advertisements, paid subscriptions, checkout, payment collection or automatic billing. Course access is free or assigned manually by the configured owner. Do not enable paid access until age-appropriate legal, safeguarding, consumer and payment-provider requirements have been reviewed separately.

## Local development

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

The development server listens on port `8080`. Schema migrations are a separate, explicit command: `npm run db:migrate`.

## Quality checks

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

**Important:** `npm run build` does not modify the database. Run `npm run db:migrate` separately only after reviewing the pending SQL, confirming the exact PostgreSQL database and taking a backup. Test on a non-production branch first; never let a routine Vercel build silently apply production migrations.

## Server-only environment

- `DATABASE_URL`: PostgreSQL connection string (Prisma Postgres supported).
- `BETTER_AUTH_SECRET`: long random Better Auth signing secret.
- `BETTER_AUTH_URL`: exact public app origin, such as `https://your-domain.example`.
- `ISSB_OWNER_USER_IDS`: comma-separated exact Better Auth user IDs allowed to administer the whole academy. Server-only.
- `ISSB_ADMIN_USER_IDS`: optional comma-separated exact user IDs allowed to review feedback and inspect the support console. Server-only.
- `XAI_API_KEY`: optional server-side AI coach key. The coach is limited to three calls per user per day; normal learning works without it.
- `GROK_AUTH_ISSUER`, `GROK_AUTH_CLIENT_ID`, `GROK_AUTH_CLIENT_SECRET`: deployment-provided broker values for optional federated sign-in. Email/password is enabled independently.

Never prefix secrets with `VITE_`, store them in localStorage, return them from a server function, or commit them to GitHub. Keep `.env` files out of source control.

## First owner setup

1. Deploy the app with the auth and database environment configured, then create an account using the owner's own email, password, real name and unique username.
2. Sign in and open **Account**. Copy the account reference shown there (the Better Auth user ID).
3. Add that exact ID to the hosting provider's server-only `ISSB_OWNER_USER_IDS` environment variable and redeploy.
4. Sign in again. The Owner Console and API Centre should now be available to that account.

Owner access is tied to an exact user ID in server configuration. There is no shared master password and no browser-side way to promote an account. Do not grant owner access to another person unless you intend to delegate full control.

## Database and hosting

Production requires `DATABASE_URL` and fails closed if it is missing. The PGLite fallback is intended for local preview only. GitHub Pages can host only the old static HTML site and cannot run this full-stack Better Auth/PostgreSQL service. Use a compatible serverless host for the full application and review the provider's current usage limits before deployment.

Email verification and password-reset email delivery still need a configured mail provider before public launch. A signed-in user can change their password from Account. Until email verification and reset delivery are configured, limit access to a controlled test group.

See [SECURITY-AND-DEPLOYMENT.md](./SECURITY-AND-DEPLOYMENT.md) for migration, ownership and launch safeguards.
