import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { FakePrintService } from '@core/backends/fake/fake-print.service';
import { IPrintService } from '@core/interfaces/i-print-service';
import { PAGES, provideFakeContent, queryAll, texts } from '@shared/testing/fixtures';
import PrivacyPageComponent from './privacy-page.component';

describe('PrivacyPageComponent', () => {
  function render(): { element: HTMLElement; printer: FakePrintService } {
    const printer = new FakePrintService();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideFakeContent().provider,
        { provide: IPrintService, useValue: printer },
      ],
    });
    const fixture = TestBed.createComponent(PrivacyPageComponent);
    fixture.detectChanges();
    return { element: fixture.nativeElement as HTMLElement, printer };
  }

  it('should show the heading, the date and every part of the policy when it loads', () => {
    const { element } = render();

    expect(element.querySelector('h1')?.textContent).toContain('Your details');
    expect(element.querySelector('.updated')?.textContent).toBe(PAGES.privacy.updated);
    expect(texts(element, '.part h2').slice(1)).toEqual(
      PAGES.privacy.sections.map((section) => section.heading),
    );
  });

  it('should show the privacy contact with a link to write to them', () => {
    const { element } = render();
    const mail = element.querySelector<HTMLAnchorElement>('.contact address a');

    expect(element.querySelector('.contact address b')?.textContent).toBe('Dinesh Balu Patole');
    expect(mail?.getAttribute('href')).toBe('mailto:contact@taalyatra.in');
  });

  it('should list the services that receive data as points', () => {
    const { element } = render();

    expect(queryAll(element, '.part li').length).toBeGreaterThan(0);
  });

  it('should open the print window when the visitor clicks Download PDF', () => {
    const { element, printer } = render();

    element.querySelector<HTMLButtonElement>('.download button')?.click();

    expect(printer.printed).toBe(1);
  });
});
