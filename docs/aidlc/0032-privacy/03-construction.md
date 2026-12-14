# 03 · Construction — Privacy policy and lead retention

Built on `feat/0032-privacy`, branched from `fix/0031-new-tab-links` (2.16.1, unmerged) because the policy's links
rely on its new-tab directive.

## Increments

1. **Print port.** `IPrintService` with `BrowserPrintService`, `FakePrintService`, `printServiceFactory` and
   `providePrint()` (privacy route only). Specs for each.
2. **Privacy page.** `features/privacy/`: DTO, `PrivacyPageModel` (paragraphs, `mailto:`), `PrivacyPageService`,
   `PrivacyPageViewModel` (`download()`), `PrivacyPageComponent`, routes. `AppRoute.Privacy`, `SeoPage.Privacy` and
   its `PAGE_META`, `ApiEndpoint.PagesPrivacy`, limits in `page-content-limits.constants.ts`. Content in
   `fake-db.json` (`pages/privacy`) from the owner's facts. `/privacy` added to the sitemap (`postbuild.mjs`).
3. **Print stylesheet.** `styles/_print.scss`: chrome hidden, dark text on a light page; the page hides its button.
4. **Links and notices.** Footer (both layouts), the proposal form's fine print (`PROPOSAL_PRIVACY_NOTE`), the chat's
   AI note (`PRIVACY_LINK_LABEL`).
5. **Editor.** `EditorTab.Privacy`, `ContentPath.PagesPrivacy`, `PRIVACY_SECTIONS`, the menu (Other pages), find
   keywords, the features list, Search and sharing.
6. **Rules.** `privacy` in `innerPages()`, `draftPages()`, the approvable and publishable paths, a role's pages and
   `isValidSeo`. The `proposals` update rule split into `isLeadStatusChange` (as before) and the new
   `isLeadAnonymised`.
7. **Retention.** `lead-retention.ts` (`LEAD_KEEP_DAYS`, `isDueForAnonymising`, `anonymisedFields`),
   `LeadsService.leads()` clears due leads, `Lead.anonymised` / `title` / `removing`, the lead card. The speed reports'
   batching moved to `commitInBatches`, now shared.
8. **Backup note** asks for files with leads to be deleted when no longer needed.
9. **Tests.** Unit specs for every new file and changed behaviour; rules tests for the privacy page and the anonymise
   rule; `e2e/specs/privacy.e2e.ts` (direct, footer, form link, download, axe) and the privacy page in the inner-page
   visual suite.
10. **Records.** ADR-0023 (ADR-0022 is kept for 0031's Instagram sync), data model, component tree, sequence diagram
    16, CHANGELOG.

## Decision log

| #   | Decision                                                          | Why                                                                                                                        |
| --- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| D1  | Download through the browser's print window, not a generated PDF  | Always matches the live text; no library or bundle cost; "Save as PDF" is built into current desktop and phone browsers.   |
| D2  | The contact details live in `pages/privacy`, not `site/config`    | The policy is one self-contained text the owner signs off; the grievance officer's name isn't a site setting.              |
| D3  | The privacy page is an ordinary editor page with manager settings | Same wiring as Achievements; a manager without a setting needs approval (the default), so the owner approves every change. |
| D4  | Privacy's title is editable in Search and sharing                 | Keeps "every `SeoPage` is editable" true instead of adding an exception.                                                   |
| D5  | Form and chat notices are code constants, not editable copy       | The notice at collection can't be edited away, as with the chat's AI note (0025).                                          |
| D6  | Anonymise in `LeadsService.leads()`, enforced by rules (ADR-0023) | No credential for a scheduled job; same pattern as the speed reports.                                                      |
| D7  | Lead test fixtures dated near the test clock                      | Fixtures from 1970 are now correctly anonymised; recent dates keep those tests about what they test.                       |
| D8  | The privacy page is never hidden or counted as a visit            | The law asks for it to be published; counting it adds nothing.                                                             |
| D9  | No cookie banner                                                  | The site sets no tracking cookies; visits are counted without them and honour Do Not Track and Global Privacy Control.     |

---

**Approval:** ☐ Approved by ____ on ____
