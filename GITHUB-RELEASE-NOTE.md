# GitHub release note — ISSB Master All-in-One

This source bundle is a working full-stack replacement for the old single-file `index.html` site.

## Repository state

- The old `main` branch must remain untouched until the replacement passes build and database checks.
- The full-stack source in this bundle has not yet been committed to GitHub.
- The earlier `issb/improved-app` branch / PR is a separate lightweight HTML iteration, not this React/TanStack application.

## Safe release order

1. Create a new branch for the full-stack source.
2. Upload the complete contents of this bundle (keep the folder structure).
3. Review the diff; do not merge to `main` yet.
4. Install dependencies and run the complete test, typecheck and lint suites.
5. Confirm the Neon organisation, project and branch; snapshot the database.
6. Run migration `0003_academy_accounts_courses.sql` on a non-production branch first.
7. Configure server-only environment variables and owner user ID.
8. Deploy a preview and test signup, access controls, enrolment, persistence and mobile layouts.
9. Only after approval should the production branch be updated.

Do not put `.env` files, database URLs, Better Auth secrets, AI keys or owner allowlists in GitHub.
