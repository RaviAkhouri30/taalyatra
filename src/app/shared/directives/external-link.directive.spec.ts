import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NEW_TAB_HINT_ID, NEW_TAB_REL, NEW_TAB_TARGET } from '@shared/constants/new-tab.constants';
import { ExternalLinkDirective } from './external-link.directive';

@Component({
  imports: [ExternalLinkDirective],
  template: '<a [appHref]="href()">Link</a>',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class HostComponent {
  public readonly href = signal('');
}

describe('ExternalLinkDirective', () => {
  function render(href: string): HTMLAnchorElement {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.href.set(href);
    fixture.detectChanges();
    return (fixture.nativeElement as HTMLElement).querySelector('a')!;
  }

  it('should set the link’s address when given one', () => {
    const link = render('/videos');

    expect(link.getAttribute('href')).toBe('/videos');
  });

  it('should open a new tab without opener or referrer when the link leads to another site', () => {
    const link = render('https://www.instagram.com/taalyatra');

    expect(link.getAttribute('target')).toBe(NEW_TAB_TARGET);
    expect(link.getAttribute('rel')).toBe(NEW_TAB_REL);
  });

  it('should point screen readers to the new-tab note when the link opens a new tab', () => {
    const link = render('https://wa.me/919800000000');

    expect(link.getAttribute('aria-describedby')).toBe(NEW_TAB_HINT_ID);
  });

  it('should stay in the tab when the link is on this site', () => {
    const link = render(`${location.origin}/team`);

    expect(link.hasAttribute('target')).toBe(false);
    expect(link.hasAttribute('rel')).toBe(false);
    expect(link.hasAttribute('aria-describedby')).toBe(false);
  });

  it('should stay in the tab when the link calls a phone number', () => {
    const link = render('tel:+919800000000');

    expect(link.hasAttribute('target')).toBe(false);
  });
});
