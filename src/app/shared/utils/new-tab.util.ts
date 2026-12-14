import { WEB_PROTOCOLS } from '@shared/constants/new-tab.constants';

/**
 * Whether a link should open in a new tab: a web page on another site. Pages on this site, and
 * `tel:` or `mailto:` links (which open an app, not a page), stay in the same tab.
 * @param href The link's address, absolute or relative.
 * @param origin This site's origin, e.g. `https://taalyatra.in`.
 * @returns `true` for an `http(s)` address on a different origin.
 */
export function opensInNewTab(href: string, origin: string): boolean {
  const url = URL.parse(href, origin);
  if (url === null) {
    return false;
  }
  return WEB_PROTOCOLS.includes(url.protocol) && url.origin !== origin;
}
