import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { BaseComponent } from '@shared/base/base-component';
import { PageHeroComponent } from '@shared/components/page-hero/page-hero.component';
import { ButtonDirective } from '@shared/directives/button.directive';
import { ButtonVariant } from '@shared/enums/button-variant.enum';
import { type PrivacyPageModel } from '../../models/privacy-page.model';
import { PrivacyPageViewModel } from '../../view-models/privacy-page.view-model';

/**
 * The privacy policy (0032): who is responsible and how to reach them, then each part of the
 * policy, with a button that saves it as a PDF through the browser's print window.
 */
@Component({
  selector: 'app-privacy-page',
  imports: [ButtonDirective, PageHeroComponent],
  templateUrl: './privacy-page.component.html',
  styleUrl: './privacy-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [PrivacyPageViewModel],
})
export default class PrivacyPageComponent extends BaseComponent<PrivacyPageModel> {
  protected override readonly model = inject(PrivacyPageViewModel);
  protected readonly ghost = ButtonVariant.Ghost;

  protected onDownload(): void {
    this.model.download();
  }
}
