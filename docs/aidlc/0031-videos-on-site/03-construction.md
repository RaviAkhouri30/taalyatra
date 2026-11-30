# 03 · Construction — Videos that play on the site (2.16.1, 2.17.0)

Built on the approved [inception](01-inception.md). Unit 1 is a fix and goes first, as 2.16.1; units 2–7 follow the
[design](02-design.md) once it is approved.

| #   | Increment                  | Files                                                                                                                                                                                 | Tests                                                                                                                                                                   |
| --- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | New tab for links (2.16.1) | `ExternalLinkDirective` (`a[appHref]`), `opensInNewTab`, `new-tab.constants.ts`; the site shell's hidden note; `[appHref]` on the 19 public components whose links may leave the site | `external-link.directive.spec.ts`, `new-tab.util.spec.ts`; `home-hero.e2e.ts` (WhatsApp in a new tab with its description, call and on-site links in the same tab), axe |

## Decisions & deviations from design

- **The URL decides, not the template.** One `[appHref]` replaces `[href]` wherever an address may lead off the site,
  and `opensInNewTab` picks the tab: `http(s)` on another origin opens a new one; this site's pages, `tel:` and
  `mailto:` don't. So an editor-entered link is handled correctly whatever it points to, and the footer credit's own
  `target` went.
- **WhatsApp, maps and YouTube open a new tab too**, not just Instagram: every link that leaves the site, as the
  inception's criterion says.
- **One hidden note for screen readers.** Many of these links take their name from `aria-label`, which would hide a
  note inside the link, so each new-tab link points to one hidden "Opens in a new tab" in the site shell through
  `aria-describedby`.
- **The admin's links are unchanged.** They already open the public site and WhatsApp in a new tab, and the preview
  banner's links stay in the tab on purpose.
- **First download:** 499.88 kB after the change, with no budget warning.

---

**Approval:** ☐ Approved by ____ on ____
