import { TestBed } from '@angular/core/testing';
import { BrowserPrintService } from '@core/backends/browser/browser-print.service';
import { providePrint } from '@core/config/provide-print';
import { IPrintService } from '@core/interfaces/i-print-service';

describe('printServiceFactory', () => {
  it('should provide the browser adapter for IPrintService', () => {
    TestBed.configureTestingModule({ providers: [providePrint()] });

    expect(TestBed.inject(IPrintService)).toBeInstanceOf(BrowserPrintService);
  });
});
