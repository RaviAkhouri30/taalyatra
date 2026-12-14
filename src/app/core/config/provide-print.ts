import { type Provider } from '@angular/core';
import { printServiceFactory } from '@core/factories/print-service.factory';
import { IPrintService } from '@core/interfaces/i-print-service';

/** @returns The `IPrintService` port's provider, for the privacy page only (its download, 0032). */
export function providePrint(): Provider {
  return { provide: IPrintService, useFactory: printServiceFactory };
}
