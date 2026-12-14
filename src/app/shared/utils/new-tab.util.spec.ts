import { opensInNewTab } from './new-tab.util';

describe('opensInNewTab', () => {
  const origin = 'https://taalyatra.in';

  it('should open a new tab when the link leads to another site', () => {
    expect(opensInNewTab('https://www.instagram.com/taalyatra', origin)).toBe(true);
  });

  it('should open a new tab when another site is reached over http', () => {
    expect(opensInNewTab('http://example.com/page', origin)).toBe(true);
  });

  it('should stay in the tab when the link is an absolute address on this site', () => {
    expect(opensInNewTab('https://taalyatra.in/videos', origin)).toBe(false);
  });

  it('should stay in the tab when the link is relative', () => {
    expect(opensInNewTab('/team#lead', origin)).toBe(false);
  });

  it('should stay in the tab when the link calls a phone number', () => {
    expect(opensInNewTab('tel:+919800000000', origin)).toBe(false);
  });

  it('should stay in the tab when the link writes an email', () => {
    expect(opensInNewTab('mailto:hello@taalyatra.in', origin)).toBe(false);
  });

  it('should stay in the tab when the address cannot be read', () => {
    expect(opensInNewTab('https://', origin)).toBe(false);
  });
});
