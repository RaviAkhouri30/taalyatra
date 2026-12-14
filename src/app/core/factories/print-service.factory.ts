import { BrowserPrintService } from '@core/backends/browser/browser-print.service';
import { type IPrintService } from '@core/interfaces/i-print-service';

/**
 * Provides the print adapter. There is one real technology; the factory keeps concrete adapters
 * out of feature code (ADR-0002), and specs provide `FakePrintService` instead.
 * @returns The browser print adapter.
 */
export function printServiceFactory(): IPrintService {
  return new BrowserPrintService();
}
