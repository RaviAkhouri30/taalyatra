import { Service } from '@angular/core';
import { type Observable } from 'rxjs';
import { ApiBaseService } from '@shared/base/api-base.service';
import { ApiEndpoint } from '@shared/enums/api-endpoint.enum';
import { type IPrivacyPageDto } from '../models/i-privacy-page';

/** Reads the privacy policy's text (`pages/privacy`, 0032). */
@Service()
export class PrivacyPageService extends ApiBaseService<IPrivacyPageDto> {
  public override attachViewDataHandler(): Observable<IPrivacyPageDto> {
    return this.attachViewApiHandler(ApiEndpoint.PagesPrivacy);
  }
}
