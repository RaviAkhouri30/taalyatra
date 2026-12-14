import { TestBed } from '@angular/core/testing';
import { FakePrintService } from '@core/backends/fake/fake-print.service';
import { IPrintService } from '@core/interfaces/i-print-service';
import { provideFakeContent } from '@shared/testing/fixtures';
import { PrivacyPageModel } from '../models/privacy-page.model';
import { PrivacyPageViewModel } from './privacy-page.view-model';

describe('PrivacyPageViewModel', () => {
  function create(): { model: PrivacyPageViewModel; printer: FakePrintService } {
    const printer = new FakePrintService();
    TestBed.configureTestingModule({
      providers: [
        provideFakeContent().provider,
        { provide: IPrintService, useValue: printer },
        PrivacyPageViewModel,
      ],
    });
    return { model: TestBed.inject(PrivacyPageViewModel), printer };
  }

  it('should build the page when its document loads', () => {
    const { model } = create();

    model.init().subscribe();

    expect(model.data()).toBeInstanceOf(PrivacyPageModel);
  });

  it('should open the print window when the visitor asks to download', () => {
    const { model, printer } = create();

    model.download();

    expect(printer.printed).toBe(1);
  });
});
