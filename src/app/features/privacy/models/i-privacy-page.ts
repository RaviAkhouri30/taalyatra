import { type IPageHeroDto } from '@shared/interfaces/i-page-hero';

/** Who is responsible for visitors' data, and how to reach them (the Grievance Officer). */
export interface IPrivacyContactDto {
  readonly title: string;
  /** What the contact is for, in a sentence or two. */
  readonly text: string;
  readonly name: string;
  readonly business: string;
  readonly address: string;
  readonly email: string;
}

/** One part of the policy: a heading, its text (a line break starts a paragraph) and any points. */
export interface IPrivacySectionDto {
  readonly heading: string;
  readonly text: string;
  readonly points: readonly string[];
}

/** The privacy policy as stored in `pages/privacy` (0032). */
export interface IPrivacyPageDto {
  readonly hero: IPageHeroDto;
  /** e.g. "Last updated: 14 December 2026". */
  readonly updated: string;
  /** The download button's label. */
  readonly download: string;
  /** How the download works, under the button. */
  readonly downloadHint: string;
  readonly contact: IPrivacyContactDto;
  readonly sections: readonly IPrivacySectionDto[];
}
