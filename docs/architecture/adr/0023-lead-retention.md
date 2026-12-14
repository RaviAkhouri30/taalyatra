# ADR-0023: Leads lose their personal details after 12 months

- **Status:** Accepted
- **Date:** 2026-12-14
- **Version:** 2.17.0

## Context

A compliance audit (0032) found that leads (`proposals`) were kept forever with the visitor's name, phone, email and
message. India's Digital Personal Data Protection Act, 2023 (s.8(7)) asks for personal data to be erased once its
purpose is served, and the new privacy policy promises 12 months. The owner still wants to count leads over time.

Firestore's TTL policies delete whole documents, which would lose the counts. A scheduled job would need a credential
that can write every lead; the Azure Function acts only with the caller's own sign-in (0019) and holds no such key.

## Decision

- **Anonymise, don't delete.** After 12 months a lead's `name`, `phone`, `email` and `message` become empty and
  `anonymisedAt` records when. Need, event type, experience, group size, event date, status and `createdAt` stay, so
  the Leads page, its filters, the CSV export, the Visits chart and the AI analysis (counts only) still count it.
- **When the admin reads leads.** `LeadsService.leads()` clears the due leads before returning them, as
  `SpeedReportService` removes old speed reports (0012). The menu's lead count runs it on every admin visit by the
  owner or a super manager, and the Leads, Visits and dashboard views run it for a manager with the Leads area. A
  failure is logged and the leads show as read; it is tried again next time.
- **The rules decide the date.** `isLeadAnonymised` accepts the change only when `createdAt` is over 365 days before
  `request.time`, only those five fields change, the four are empty and `anonymisedAt` is a time. The app waits one day
  longer (366) so a fast computer clock never makes a whole commit fail.
- **The shared batching** of both clean-ups lives in `commitInBatches` (500 writes per commit).

## Consequences

- If nobody with Leads access opens the admin, old leads keep their details until someone does. The owner signs in
  often; a scheduled job can replace this later without changing the rules.
- A lead from before 1.8.1 has no `createdAt` and can't be dated, so it is never anonymised; the owner can remove it
  on the Leads page.
- Enquiry emails in the owner's inbox and downloaded backups or CSV files are outside the app. The policy promises the
  inbox is cleared within 12 months; that is the owner's task (0032 operations).
- Changing the period means changing `LEAD_KEEP_DAYS`, the rule's `duration.value(365, 'd')` and the policy text
  together.
