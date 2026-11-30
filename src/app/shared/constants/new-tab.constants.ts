/** Where a link to another site opens (2.16.1): a new tab, so the site stays open behind it. */
export const NEW_TAB_TARGET = '_blank';

/**
 * Security: the new tab gets no `window.opener` back into this page (reverse tabnabbing) and no
 * referrer naming the page it came from.
 */
export const NEW_TAB_REL = 'noopener noreferrer';

/** Id of the one hidden "opens in a new tab" note that every such link points to. */
export const NEW_TAB_HINT_ID = 'new-tab-hint';

/** What a screen reader adds to a link that opens in a new tab (WCAG 3.2.5, technique G201). */
export const NEW_TAB_HINT = 'Opens in a new tab';

/** The address schemes that load a page; `tel:`, `mailto:` and the rest hand off to an app. */
export const WEB_PROTOCOLS: readonly string[] = ['http:', 'https:'];
