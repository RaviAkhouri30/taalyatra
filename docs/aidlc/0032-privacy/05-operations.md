# 05 · Operations — Privacy policy and lead retention

## Release

- **Merged** to `main` on 2026-12-14 (PRs #73 and #74, with 2.16.1's link fix); the site deploy runs from `main`.

- **Version:** 2.17.0 (MINOR: a feature). If 0031's videos ship first, this becomes 2.18.0.
- **Order:** merge `fix/0031-new-tab-links` (2.16.1) first; this branch is built on it.
- `npm run release:minor` after the merge, by the owner (it commits and tags).

## Deploy notes

1. **Back up first:** `npm run export:firestore -- <key.json>`.
2. **Keep any old lead you still need.** On first sign-in after release, every lead over a year old loses its name,
   phone, email and message. Export them from Leads (CSV) or a backup with leads beforehand if needed.
3. **Rules:** `npm run deploy:rules` (privacy page, Search and sharing key, the anonymise rule).
4. **Content:** `npm run seed:firestore -- <key.json> --dry-run`, check it lists only `pages/privacy`, then `--yes`.
   It creates missing documents only.
5. Deploy the site as usual (Azure Static Web Apps). `/privacy` is in `sitemap.xml`.

## Owner's standing tasks (the policy promises them)

- **Inbox:** delete enquiry emails from contact@taalyatra.in once they're no longer needed, e.g. a monthly clear-out.
- **Files:** delete backups with leads and CSV exports when no longer needed.
- **Requests:** answer a request to see, correct or delete details as soon as possible and within 90 days (the
  longest the DPDP Rules allow); remove the lead on the Leads page.
- **Changes:** when a service changes (a new email provider, analytics, payments), update the policy and its date.

## Monitoring

- After deploy: open `/privacy`, press Download PDF and check the saved file shows the policy alone.
- Open the admin: the browser console shows no "Old leads could not be anonymised" error.
- A year after the first lead with `createdAt`, check that lead shows "Details removed after 12 months".

## Rollback

- Redeploy the previous site build and `firestore.rules` from the 2.16.1 tag. `pages/privacy` can stay; nothing
  reads it.
- Anonymised leads can't be restored except from a backup with leads made before the release.

---

**Approval:** ☐ Approved by ____ on ____
