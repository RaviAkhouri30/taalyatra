import { PAGE_MAX_ITEMS, PAGE_MAX_LENGTH } from '@shared/constants/page-content-limits.constants';
import { AppRoute } from '@shared/enums/app-route.enum';
import { PageAnchor } from '@shared/enums/page-anchor.enum';
import { ContentPath } from '../models/content-path.enum';
import { FieldKind } from '../models/field-kind.enum';
import { type IEditorSection } from '../models/i-editor-section';
import { type FieldSchema } from '../models/i-field-schema';
import { groupList } from './home-parts';
import { PAGE_HERO_FIELD, group } from './page-parts';
import { buttonLabel, multiline, text } from './schema-fields';

const L = PAGE_MAX_LENGTH;

/**
 * @param id The card's id.
 * @param title The card's heading.
 * @param fields Its fields.
 * @returns A card of the privacy policy page.
 */
function card(id: string, title: string, fields: readonly FieldSchema[]): IEditorSection {
  return {
    id,
    title,
    path: ContentPath.PagesPrivacy,
    anchor: PageAnchor.Top,
    page: AppRoute.Privacy,
    fields,
  };
}

/** The privacy policy (0032): its heading and download, the privacy contact, then its parts. */
export const PRIVACY_SECTIONS: readonly IEditorSection[] = [
  card('privacy-heading', 'Page heading and download', [
    PAGE_HERO_FIELD,
    text('updated', 'Last updated', {
      required: true,
      maxLength: L.label,
      hint: 'Change the date whenever you change the policy, e.g. Last updated: 14 December 2026.',
    }),
    buttonLabel('download', 'Download button'),
    text('downloadHint', 'Under the button', { maxLength: L.note }),
  ]),
  card('privacy-contact', 'Privacy contact', [
    group('contact', 'Privacy contact (Grievance Officer)', [
      text('title', 'Heading', { required: true, maxLength: L.cardTitle }),
      multiline('text', 'Text', { maxLength: L.note }),
      text('name', 'Name', {
        required: true,
        maxLength: L.cardTitle,
        hint: 'The person responsible for visitors’ data. The law asks for a name.',
      }),
      text('business', 'Business', { maxLength: L.cardTitle }),
      multiline('address', 'Address', { required: true, maxLength: L.address }),
      {
        key: 'email',
        label: 'Email for privacy requests',
        kind: FieldKind.Email,
        required: true,
        maxLength: L.email,
      },
    ]),
  ]),
  card('privacy-parts', 'Policy', [
    groupList('sections', ['Parts', 'Add part', 'Part'], PAGE_MAX_ITEMS.privacySections, [
      text('heading', 'Heading', { required: true, maxLength: L.cardTitle }),
      multiline('text', 'Text', {
        maxLength: L.privacyText,
        hint: 'Each line starts a new paragraph.',
      }),
      {
        key: 'points',
        label: 'Points',
        kind: FieldKind.List,
        addLabel: 'Add point',
        maxItems: PAGE_MAX_ITEMS.privacyPoints,
        item: multiline('point', 'Point', { required: true, maxLength: L.privacyPoint }),
      },
    ]),
  ]),
];
