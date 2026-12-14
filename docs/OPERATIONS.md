# Production rollback and monitoring runbook

**Scope:** Locus static site on Vercel at [locus.jesicat.online](https://locus.jesicat.online), deployed from `Jesi-Jemison/locus` `main`.  
**Last reviewed:** 14 December 2026

## Monitoring

After every production promotion or rollback, check:

1. Vercel shows the intended deployment as **Ready** and assigned to the production alias.
2. Open `https://locus.jesicat.online/` in a clean tab. Confirm the page renders and its title, navigation and public-atlas label appear.
3. Check Explore/map, one Census area profile, comparison, and a workbook download. Confirm static assets and data return successfully and the browser console has no new blocking errors.
4. Check Vercel deployment/runtime logs and project observability for new build or runtime errors. Record the deployment ID, commit, time, checks, and any incident in `docs/EXECUTION_LEDGER.md`.

This is a manual operational check, not an uptime alerting service. Establish external availability alerts before beta if continuous detection is required.

## Rollback triggers

Rollback when a production change prevents a core route from loading, corrupts or breaks a published download, introduces a serious privacy/security regression, or causes sustained service errors that cannot be corrected quickly. Record the symptom and affected deployment before changing traffic.

## Vercel rollback procedure

1. Pause merges and deployment changes. Identify the currently aliased production deployment and a known-good **Ready** production deployment. Check their commit SHAs and deployment logs.
2. Check whether the release includes database migrations or other stateful changes. A Vercel static-site rollback does not roll back Supabase schema or data. Plan a separate compatible data recovery if needed; do not run destructive database changes as part of this procedure.
3. In Vercel, request rollback of the Locus project to the selected known-good deployment. Record the old and target deployment IDs.
4. Wait for the production alias to point to the target deployment. If the request fails or the target is not Ready, stop and use Vercel's deployment controls with the last known-good Ready deployment.
5. Run the monitoring checks above against the custom domain. Verify the visible app, map, profile, comparison and downloads.
6. Keep the faulty deployment and its logs for diagnosis. Fix forward on a branch, preview it, and merge through the normal GitHub-to-Vercel path.
7. After the fix is Ready and verified, promote it through Vercel or merge the corrected commit to `main`. Confirm the custom domain points to the intended release and repeat the checks.
8. Update the execution ledger with timestamps, deployment IDs/SHAs, symptoms, outcome, and any follow-up work.

## Safe rehearsal

Exercise this procedure only in an agreed short window. Use two Ready deployments that contain the same application code (for example, adjacent documentation-only deployments), so the exercise does not intentionally remove a live feature. Record the active deployment, roll back to the previous one, verify the alias and core routes, then promote the original deployment back and verify again. Do not rehearse by changing Supabase data or schemas.

## Recovery limits

- Vercel rollback changes which deployment serves production; it does not revert Git history.
- Database migrations, uploaded data, and other external state are not undone by a site rollback.
- If the known-good deployment is unhealthy or the alias does not converge, stop repeated changes and use Vercel deployment details/logs to diagnose before retrying.
- This procedure does not replace tested database backups or an incident-response plan.
