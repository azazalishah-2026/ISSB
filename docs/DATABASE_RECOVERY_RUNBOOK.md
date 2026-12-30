# Prisma Postgres Recovery Runbook — ISSB Master

**Status:** Procedure documented; recovery has NOT been executed or rehearsed.  
**Last reviewed:** 2026-12-31  
**Scope:** Controlled recovery into a new database. This runbook does not authorize a Production restore or connection switch.

## Current recovery posture
- Candidate database: Prisma project `ISSB Master`, database `ISSB Master`, ID `db_jshs6to5mw0h22lvwx6puk0k`.
- Automated backup inventory: empty at the last read-only check.
- Point-in-time recovery: available, 12-hour window at the last check.
- A restore operation creates a separate database; it does not overwrite the source database.
- No restore, environment change, deployment, or Production data modification has been performed.

## Preconditions
1. Declare the incident, affected service, incident lead and authorised decision-maker.
2. Verify the Production project and database IDs using read-only Prisma inventory. Never select a target by display name alone.
3. Re-read the current PITR window immediately before recovery. Select a UTC target time inside the returned oldest/newest bounds and before the incident-causing change.
4. Record the incident timeline, target time, current database ID, current deployment ID and current environment-variable metadata. Do not copy secrets into tickets, logs or chat.
5. Confirm the recovery destination name is unique and that the workspace has capacity. A recovered database may contain personal learner data and must receive the same access restrictions as Production.
6. Obtain explicit owner/incident approval for creating the recovered database and for any later application cutover.

## Recovery procedure
1. Use Prisma's recovery operation with the confirmed source `databaseId`, an approved `targetTime` from the live PITR window, and a unique destination such as `issb-recovery-YYYYMMDD-HHMM`. The operation restores into a new database.
2. Do not change Vercel `DATABASE_URL` at this stage. Keep the existing Production database and deployment intact.
3. Verify the new database identity, region, ready status and recovery metadata through read-only inventory.
4. Run only approved read-only validation queries against the recovered database:
   - migration ledger filenames/timestamps;
   - required schema/table presence;
   - row counts for approved operational tables only, without returning learner content;
   - auth/session schema and application feature-control values;
   - data freshness around the selected recovery point.
5. Validate application compatibility against the recovered database in an isolated non-production deployment with access controls. Do not expose recovered learner data to public preview URLs.
6. Obtain a separate explicit approval before any cutover. If approved, update the Production connection only through the authorised Vercel environment workflow, redeploy in a controlled window, run smoke checks, and monitor errors.
7. Keep the original database unchanged until the recovery is accepted and the incident lead authorises retention/cleanup. Do not delete the source database as part of this runbook.
8. Record the final outcome, data-loss window, validation evidence, approvals and rollback decision.

## Rollback and safety
- Before cutover, rollback is simply to abandon the recovered database; the original Production database and URL remain unchanged.
- After cutover, revert the application connection to the previously recorded Production connection using the approved secret-management workflow, then redeploy and smoke-test. Never paste the secret into source control or logs.
- A PITR recovery is not a substitute for a verified application-level rollback or a tested recovery exercise.
- Do not run destructive SQL against the source Production database.
- Do not perform a restore merely to test the procedure: a recovery database can contain real learner data and may incur provider usage.

## Outstanding verification
- [ ] Owner/incident approval workflow confirmed.
- [ ] Recovery operation tested on a non-production dataset that contains no real learner data.
- [ ] Application smoke-test and isolated-access procedure verified.
- [ ] Production cutover and rollback procedure reviewed by the owner.
