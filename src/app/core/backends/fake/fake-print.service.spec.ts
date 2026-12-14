import { FakePrintService } from './fake-print.service';

describe('FakePrintService', () => {
  it('should count each print request', () => {
    const printer = new FakePrintService();

    printer.print();
    printer.print();

    expect(printer.printed).toBe(2);
  });
});
