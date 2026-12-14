import { type IPrintService } from '@core/interfaces/i-print-service';

/** Printing for specs: counts the requests instead of opening the browser's print window. */
export class FakePrintService implements IPrintService {
  /** How many times printing was asked for. */
  public printed = 0;

  public print(): void {
    this.printed += 1;
  }
}
