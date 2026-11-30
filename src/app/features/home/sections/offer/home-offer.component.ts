import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BaseComponent } from '@shared/base/base-component';
import { FestivalIconComponent } from '@shared/components/festival-icon/festival-icon.component';
import { FestiveEffectsComponent } from '@shared/components/festive-effects/festive-effects.component';
import { CARD_DIYA } from '@shared/constants/promo.constants';
import { ButtonDirective } from '@shared/directives/button.directive';
import { FestivalLookDirective } from '@shared/directives/festival-look.directive';
import { ButtonVariant } from '@shared/enums/button-variant.enum';
import { PageAnchor } from '@shared/enums/page-anchor.enum';
import { HomeOfferViewModel } from './home-offer.view-model';
import { type OfferModel } from './offer.model';
import { ExternalLinkDirective } from '@shared/directives/external-link.directive';

/**
 * Seasonal offer band (design `#diwali`): the festival's colours and animation (2.16.0), the
 * package cards and two calls to action. Renders nothing when no offer is running.
 */
@Component({
  selector: 'app-home-offer',
  imports: [
    ExternalLinkDirective,
    ButtonDirective,
    FestivalIconComponent,
    FestivalLookDirective,
    FestiveEffectsComponent,
    NgOptimizedImage,
    RouterLink,
  ],
  templateUrl: './home-offer.component.html',
  styleUrl: './home-offer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [HomeOfferViewModel],
})
export class HomeOfferComponent extends BaseComponent<OfferModel> {
  protected override readonly model = inject(HomeOfferViewModel);
  protected readonly anchor = PageAnchor.Diwali;
  protected readonly buttonVariant = ButtonVariant;
  protected readonly diya = CARD_DIYA;
}
