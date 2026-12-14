import { Injectable, inject } from '@angular/core';
import { type Observable, tap } from 'rxjs';
import { IPrintService } from '@core/interfaces/i-print-service';
import { ViewModel } from '@shared/base/view-model';
import { PrivacyPageModel } from '../models/privacy-page.model';
import { PrivacyPageService } from '../services/privacy-page.service';

/** Loads the privacy policy from its one document, and saves it as a PDF on request (0032). */
@Injectable()
export class PrivacyPageViewModel extends ViewModel<PrivacyPageModel> {
  private readonly pageService = inject(PrivacyPageService);
  private readonly printer = inject(IPrintService);

  /** Opens the browser's print window, where the visitor chooses "Save as PDF". */
  public download(): void {
    this.printer.print();
  }

  protected override attachViewHandler(): Observable<unknown> {
    return this.pageService.attachViewDataHandler().pipe(
      tap((dto) => {
        this.setData(new PrivacyPageModel(dto));
      }),
    );
  }
}
