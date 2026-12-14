import { type IPageHeroDto } from '@shared/interfaces/i-page-hero';
import { type IPrivacyContactDto, type IPrivacyPageDto } from './i-privacy-page';

/** The privacy contact, with a link to write to them. */
export interface IPrivacyContact extends IPrivacyContactDto {
  /** A `mailto:` link, or empty when there's no address. */
  readonly mailLink: string;
}

/** A part of the policy, ready for display. */
export interface IPrivacySection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly points: readonly string[];
}

/**
 * @param text Text where each line is a paragraph.
 * @returns Its paragraphs, trimmed, without empty lines.
 */
export function paragraphsOf(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '');
}

/** The privacy policy page (0032), ready for display. */
export class PrivacyPageModel {
  public readonly hero: IPageHeroDto;
  public readonly updated: string;
  public readonly download: string;
  public readonly downloadHint: string;
  public readonly contact: IPrivacyContact;
  public readonly sections: readonly IPrivacySection[];

  /** @param dto The page's text. */
  public constructor(dto: IPrivacyPageDto) {
    this.hero = dto.hero;
    this.updated = dto.updated;
    this.download = dto.download;
    this.downloadHint = dto.downloadHint;
    const email = dto.contact.email.trim();
    this.contact = { ...dto.contact, email, mailLink: email ? `mailto:${email}` : '' };
    this.sections = dto.sections.map((section) => ({
      heading: section.heading,
      paragraphs: paragraphsOf(section.text),
      points: section.points.map((point) => point.trim()).filter((point) => point !== ''),
    }));
  }
}
