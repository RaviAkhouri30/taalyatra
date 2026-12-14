import { DOCUMENT } from '@angular/common';
import { Directive, computed, inject, input } from '@angular/core';
import { NEW_TAB_HINT_ID, NEW_TAB_REL, NEW_TAB_TARGET } from '@shared/constants/new-tab.constants';
import { opensInNewTab } from '@shared/utils/new-tab.util';

/**
 * Gives a link its address, and opens it in a new tab when it leads to another site (2.16.1):
 * Instagram, YouTube, WhatsApp, maps. Pages on this site and `tel:` / `mailto:` links open as
 * usual. A new-tab link is described as such to screen readers through the site shell's hidden
 * note, which also works for links whose name comes from `aria-label`.
 *
 * Use `[appHref]` in place of `[href]` on any `<a>` whose address may be outside the site.
 */
@Directive({
  selector: 'a[appHref]',
  host: {
    // `attr.href` is sanitised as a URL, exactly like the `[href]` property binding it replaces.
    '[attr.href]': 'appHref()',
    '[attr.target]': 'newTab() ? target : null',
    '[attr.rel]': 'newTab() ? rel : null',
    '[attr.aria-describedby]': 'newTab() ? hintId : null',
  },
})
export class ExternalLinkDirective {
  /** The link's address, absolute or relative. */
  public readonly appHref = input.required<string>();

  protected readonly target = NEW_TAB_TARGET;
  protected readonly rel = NEW_TAB_REL;
  protected readonly hintId = NEW_TAB_HINT_ID;
  protected readonly newTab = computed(() => opensInNewTab(this.appHref(), this.origin));

  private readonly origin = inject(DOCUMENT).location.origin;
}
