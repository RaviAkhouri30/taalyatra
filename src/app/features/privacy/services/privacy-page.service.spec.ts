import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ApiEndpoint } from '@shared/enums/api-endpoint.enum';
import { PAGES, provideFakeContent } from '@shared/testing/fixtures';
import { PrivacyPageService } from './privacy-page.service';

describe('PrivacyPageService', () => {
  it('should read the policy document when asked for the page', async () => {
    const backend = provideFakeContent();
    TestBed.configureTestingModule({ providers: [backend.provider] });

    const page = await firstValueFrom(TestBed.inject(PrivacyPageService).attachViewDataHandler());

    expect(page).toEqual(PAGES.privacy);
    expect(backend.get).toHaveBeenCalledWith(ApiEndpoint.PagesPrivacy);
  });
});
