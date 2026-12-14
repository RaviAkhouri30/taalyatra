import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { type IPrintService } from '@core/interfaces/i-print-service';

/** Prints with the browser's own print window, which also saves the page as a PDF (0032). */
export class BrowserPrintService implements IPrintService {
  private readonly view = inject(DOCUMENT).defaultView;

  public print(): void {
    // `print` is missing in some embedded browsers (e.g. in-app web views); nothing happens there.
    if (typeof this.view?.print === 'function') {
      this.view.print();
    }
  }
}
