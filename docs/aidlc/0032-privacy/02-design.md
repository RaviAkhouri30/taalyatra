# 02 · Design — Privacy policy and lead retention

## Owner's facts (2026-12-14)

| Fact                           | Value                                                                                                                                       |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Business                       | Taalyatra Drum Circle                                                                                                                       |
| Responsible person (grievance) | Dinesh Balu Patole                                                                                                                          |
| Address                        | Parmar Square, B106, Kharadi South Main Road, above Habib Saloon, opp. City Pride Theatre, Rakshak Nagar, Kharadi, Pune, Maharashtra 411014 |
| Privacy email                  | contact@taalyatra.in                                                                                                                        |
| Inbox EmailJS delivers to      | contact@taalyatra.in                                                                                                                        |
| Retention                      | 12 months (365 days)                                                                                                                        |
| Download                       | The policy can be downloaded                                                                                                                |

The domain's WHOIS record (taalyatra.in, GoDaddy) hides the registrant's name. It shows the organisation "Drum circle",
Maharashtra, India, which agrees with the owner's facts.

## Domain model

```mermaid
classDiagram
  class IPrivacyPageDto {
    hero: IPageHeroDto
    updated: string
    download: string
    downloadHint: string
    contact: IPrivacyContactDto
    sections: IPrivacySectionDto[]
  }
  class IPrivacyContactDto {
    title: string
    text: string
    name: string
    business: string
    address: string
    email: string
  }
  class IPrivacySectionDto {
    heading: string
    text: string
    points: string[]
  }
  class PrivacyPageModel {
    hero
    updated
    contact: IPrivacyContact
    sections: IPrivacySection[]
  }
  class Lead {
    anonymised: boolean
  }
  class LeadRetention {
    <<functions>>
    isDue(lead, now) bool
    anonymisedFields(lead, now) DocumentFields
  }
  IPrivacyPageDto --> IPrivacyContactDto
  IPrivacyPageDto --> IPrivacySectionDto
  PrivacyPageModel ..> IPrivacyPageDto : built from
  LeadRetention ..> Lead
```

- `PrivacyPageModel` splits each section's text into paragraphs (on line breaks) and turns the email into a `mailto:`
  link, so the template holds bindings only.
- `pages/privacy` is one document, like the other inner pages. It holds the controller's details itself rather than
  reading `site/config`, so the published policy is one self-contained text the owner signs off.

## Component tree

```mermaid
flowchart TD
  routes["app.routes.ts: /privacy (lazy)"] --> privacyRoutes["privacy.routes.ts (providePrint)"]
  privacyRoutes --> page["PrivacyPageComponent (container)"]
  page --> vm["PrivacyPageViewModel"]
  vm --> svc["PrivacyPageService → pages/privacy"]
  vm --> print["IPrintService (port)"]
  page --> hero["PageHeroComponent"]
  footer["FooterComponent"] -. "Privacy link" .-> routes
  form["ProposalFormComponent"] -. "notice + link" .-> routes
  chat["AssistantPanelComponent"] -. "AI note + link" .-> routes
```

## Download

The page has a **Download PDF** button. It opens the browser's print window, whose "Save as PDF" is built into every
current browser (desktop and phone). This keeps the downloaded copy identical to the live, editable text and adds no
library (a PDF generator would add tens of kilobytes to the page and a dependency to keep up to date).

- `IPrintService` (`core/interfaces`) is a new port with `print(): void`. `BrowserPrintService` calls `window.print()`;
  `FakePrintService` counts calls for specs. `providePrint()` provides it on the privacy route only.
- A global print stylesheet (`styles/_print.scss`) hides the site chrome (bars, header, footer, floating buttons,
  toasts) on every page, and the page hides its own button, so the saved file is the policy alone.

## Lead retention

```mermaid
sequenceDiagram
  participant Admin as Admin page (owner or manager with Leads)
  participant Leads as LeadsService.leads()
  participant Store as IDocumentStore
  participant Rules as firestore.rules
  Admin->>Leads: leads()
  Leads->>Store: readAll(proposals)
  Store-->>Leads: every lead
  Leads->>Leads: isDue(lead, now): received more than 366 days ago and not anonymised
  alt some are due
    Leads->>Store: commit(Set each due lead: name, phone, email, message = "", anonymisedAt)
    Store->>Rules: update proposals/{id}
    Rules-->>Store: allowed only if createdAt is over 365 days old and only those fields change
    Store-->>Leads: done (on a failure, the leads show as they were)
  end
  Leads-->>Admin: leads, the due ones anonymised
```

- **Where it runs.** In `LeadsService.leads()`, which every admin view that counts or lists leads already calls (the
  menu's count, the dashboard, Leads, Visits). It mirrors `SpeedReportService`, which removes old speed reports the
  same way. The batching loop both use moves to a shared `commitInBatches` helper.
- **What stays.** Need, event type, experience, group size, event date, status and received time, so the Leads page,
  its filters, the CSV export and the AI analysis (counts only) keep counting every lead.
- **The rules decide.** A new branch of the `proposals` update rule accepts an anonymise only when
  `resource.data.createdAt < request.time - duration.value(365, 'd')`, only `name`, `phone`, `email`, `message` and
  `anonymisedAt` change, the four are empty and `anonymisedAt` is a timestamp string. A lead with no `createdAt`
  (before 1.8.1) is never anonymised by the app; the owner can still remove it.
- **A day's margin.** The app waits 366 days, one more than the rules, so a computer whose clock runs fast never asks
  too early (one refused write fails the whole commit).
- **Twice at once.** The menu and a page may run it together. The second write changes only `anonymisedAt`, which the
  rule accepts, so it is harmless.
- **Lead card.** An anonymised lead shows "Details removed after 12 months" in place of the name, contact links and
  message, and cannot be confirmed for removal by name.

## Editor

The privacy page is an editor page like Achievements: `EditorTab.Privacy` ('privacy'), `ContentPath.PagesPrivacy`,
`PRIVACY_SECTIONS` (heading and download, contact, sections). `firestore.rules` gains `privacy` in `innerPages()`,
`draftPages()`, the publishable and approvable paths, and a role's pages. A manager without a setting for it needs
approval, the default, so the owner approves every change to the policy.

## Notices

- **Contact form:** under the fine print, `PROPOSAL_PRIVACY_NOTE` ("We use these details only to reply about your
  event.") and a "Privacy policy" link, held in code like the chat's AI note, so the notice can't be edited away.
- **Chat:** the AI note gains the same link.
- **Footer:** "Privacy" beside "Admin" in both footer layouts.
- **Backups:** the "Include leads" option says the file holds people's contact details and should be deleted when no
  longer needed.

## Not changed

- No cookie banner: the site sets no tracking cookies.
- The privacy page isn't counted as a visit (`VISIT_PAGES`), isn't hideable (it must stay published) and has no
  owner-edited search text (its title and description come from `PAGE_META`).

---

**Approval:** ☐ Approved by ____ on ____
