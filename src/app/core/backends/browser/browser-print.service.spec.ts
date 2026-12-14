import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { BrowserPrintService } from './browser-print.service';

describe('BrowserPrintService', () => {
  function create(defaultView: unknown): BrowserPrintService {
    TestBed.configureTestingModule({
      providers: [{ provide: DOCUMENT, useValue: { defaultView } }],
    });
    return TestBed.runInInjectionContext(() => new BrowserPrintService());
  }

  it('should open the print window when the browser can print', () => {
    const print = vi.fn();

    create({ print }).print();

    expect(print).toHaveBeenCalledOnce();
  });

  it('should do nothing when the browser has no print window', () => {
    expect(() => {
      create({}).print();
    }).not.toThrow();
  });

  it('should do nothing when there is no window', () => {
    expect(() => {
      create(null).print();
    }).not.toThrow();
  });
});
