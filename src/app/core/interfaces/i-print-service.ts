/**
 * Port for printing the current page (CLAUDE.md §3), which is also how a visitor saves it as a PDF:
 * every current browser offers "Save as PDF" in its print window (0032). Also the DI token;
 * `printServiceFactory` provides the browser adapter, and specs provide `FakePrintService`.
 */
export abstract class IPrintService {
  /** Opens the browser's print window for the current page; does nothing where printing is missing. */
  public abstract print(): void;
}
