# 01 · Inception — Privacy policy and lead retention

## Problem / goal

A compliance audit of the repository (2026-12-14) compared the code with the owner's answers about who uses the site.
The site targets India only, has no sign-ups, and collects personal data in one place: the contact form (name, phone,
email, event details and a free-text message), stored in `proposals/` and emailed to the owner through EmailJS.

The code is careful: no analytics or ad trackers, a visit counter that stores only page, device and time and honours
Do Not Track and Global Privacy Control, an AI note on the chat, a leads analysis that sends counts only, and strict
`firestore.rules`. The gaps are what the site tells people and how long it keeps their details:

- **No privacy policy and no privacy contact.** Nothing in `src/` mentions privacy, terms or a grievance contact. The
  IT (Reasonable Security Practices…) Rules 2011, Rules 4 and 5(9), require a published privacy policy and a grievance
  contact from anyone handling personal information in business, now. The Digital Personal Data Protection Act 2023
  (DPDP), Section 5, adds a notice at collection when its Rules take effect (expected around May 2027).
- **No notice on the form.** People who send an enquiry are not told what their details are used for.
- **Leads are kept forever, in full.** Nothing removes a lead's personal details once it has been dealt with
  (DPDP Section 8(7)). The owner wants to keep counts of leads over time, not the people's details.
- **No published way to ask for deletion.** The owner can already delete a lead (`leads.service.ts`), but visitors
  aren't told how to ask.
- **Children.** Under DPDP a child is anyone under 18. Children are not customers, but nothing says so.

**Goal:** a visitor can read, in plain words, what the site collects, who receives it, how long it is kept and how to
have it removed; the form points to that page; and old leads lose their personal details on their own while their
counts remain.

Not in scope: a cookie banner. The site sets no tracking cookies and loads no analytics, so a banner would ask for
consent to nothing. GDPR and the EU AI Act: the site does not offer its services in the EU or UK.

## User stories

- **As a visitor, I want to know what happens to the details I send**, so I can trust the site with my phone number.
- **As a visitor, I want to know how to have my details removed**, and whom to ask.
- **As the owner, I want old leads to lose their personal details on their own**, so I keep my lead counts without
  keeping people's data longer than needed.
- **As the owner, I want to update the policy text myself** when a service changes, without a release.

## Acceptance criteria

**Privacy page**

- [ ] Given any public page, then the footer has a "Privacy" link to `/privacy`.
- [ ] Given `/privacy`, then it states, from what the code does: who is responsible and how to contact them (the
      grievance contact); what the contact form collects and why; that typed chat questions go to an AI provider and
      should not contain personal details; that visits are counted anonymously and no tracking cookies are used; each
      service that receives data and what it receives (Google Firebase — stored in India, EmailJS, the owner's email
      provider, Groq, Microsoft Azure, Cloudinary); how long leads are kept; how to ask for removal; that enquiries
      should come from adults; and the date it was last updated.
- [ ] Given the page, then it is lazy-loaded, has its own title and description, and passes an axe WCAG 2.2 AA scan on
      desktop, tablet and mobile.

**Notice on the form**

- [ ] Given the contact form, then the fine print under it says the details are used only to reply about the event and
      links to the privacy page.
- [ ] Given the chat, then its AI note links to the privacy page.

**Lead retention**

- [ ] Given a lead older than the retention period, when an owner or a manager with the leads area opens the admin,
      then its name, phone, email and message are cleared and it is marked anonymised; its need, event type,
      experience, group size, event date, status and received time stay.
- [ ] Given `firestore.rules`, then a lead may be anonymised only once it is older than the retention period, and only
      by clearing exactly those four fields. Nothing else about a lead can change (as today).
- [ ] Given anonymised leads, then the Leads page and the AI leads analysis still count them, and the Leads page shows
      them as "Details removed".
- [ ] Given the rules tests, then a lead younger than the period can't be anonymised, and an anonymise that changes
      any other field is refused.

**Backups**

- [ ] Given the "Include leads" backup option, then a short note says the file holds people's contact details and
      should be deleted when no longer needed.

## Units of work

1. **Privacy page:** a lazy `/privacy` route with a container and presentational sections, content from Firestore
   (`pages/privacy`) with the Fake backend's copy, footer link. Editable in the admin editor like the other inner
   pages (`innerPages()` in the rules gains `privacy`).
2. **Form and chat notice:** the contact form's fine print and the chat's AI note link to `/privacy`.
3. **Lead retention:** a pure `LeadRetention` policy (which leads are due), an anonymise write in `LeadsService`, run
   once when the leads area loads; the `Lead` model knows it is anonymised; a rules change and rules tests.
4. **Backup note:** the "Include leads" option explains what the file holds.
5. **Records:** design, construction and verification docs; data-model and sequence diagrams; ADR for the retention
   approach (anonymise on admin load, enforced by rules, rather than a scheduled job); version bump and CHANGELOG.

## Risks & open questions

- **Facts only the owner has:** given on 2026-12-14 and recorded in [02-design.md](02-design.md). The owner also
  asked for the policy to be downloadable.
- **Retention runs only when someone opens the admin.** If nobody signs in for months, old leads keep their details
  until the next visit. Accepted: the owner checks leads often. A scheduled job would need a service credential the
  API does not hold today (it acts with the caller's own sign-in, 0019).
- **Already-old leads.** On the first run, every lead past the period is anonymised at once. The owner should export
  any lead they still need before release.
- **Legal review.** The policy is written from the code and the owner's answers, not by a lawyer. The DPDP Rules'
  start dates should be confirmed before relying on them.
- **Terms of use:** not required by law for an enquiry-only site. Left out unless the owner asks.
- **Version:** the next minor release after 0031 (2.17.0), so 2.18.0 if 0031 ships first.

---

**Approval:** ☑ Approved by the owner on 2026-12-14 ("plan approved, do the changes").
