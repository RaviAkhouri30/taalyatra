# 04 · Verification — Privacy policy and lead retention

Run on 2026-12-14, branch `feat/0032-privacy`, macOS.

| Check                                  | Result                                                                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run verify`                       | ✔ format, lint (0/0), 118 diagrams, typecheck, build                                                                                           |
| Unit tests (`test:coverage`)           | ✔ 418 files, 2554 tests · statements 99.24 %, branches 96.64 %, functions 98.62 %, lines 99.38 %                                               |
| `npm run test:api`                     | ✔ 22 files, 195 tests · statements 99.34 %, branches 98.59 %                                                                                   |
| Budgets                                | ✔ no warning (the links use Bootstrap's `text-decoration-underline`, which kept the chat panel's styles under 4 kB)                            |
| `npm run test:rules`                   | ✔ 18 files, 449 tests, including the privacy page and the anonymise rule                                                                       |
| `npm run e2e` (3 viewports, 8 workers) | 802 passed, 3 failed, 2 skipped; the 3 passed when re-run (below)                                                                              |
| Re-run of the affected specs           | ✔ `admin-tour`, `admin-chat-form`, `home-visual`, `privacy`: 96 passed on desktop, tablet and mobile                                           |
| `npm run e2e:firebase`                 | 50 passed, 1 failed; the failure (`firebase-roles` "two managers", a sign-out right after a reload) passed 9/9 when re-run (3 × each viewport) |
| SonarQube, Lighthouse                  | not run here (need the Sonar server and a deployed build)                                                                                      |

## E2E notes

- **Visual baselines re-recorded** for the intended changes only, each reviewed by eye: `privacy-1` and `privacy-2`
  (new), the home `#contact` section (the notice and link under the form) and the manager form (one more page row),
  on all three viewports. The manager form's baseline already captured only its top rows before this change.
- **Under 8 workers**, three admin tests timed out in the first run and two other tests (a tablet axe scan, the tablet
  `#shows` screenshot) in the second; none touches this feature's code, and all pass when run again.
- **`admin-tour` "Features" link** was ambiguous: the Help menu and the side panel both have a link named Features, so
  the test failed whenever both were visible. It now clicks the Help menu's link.

---

**Approval:** ☐ Approved by ____ on ____
