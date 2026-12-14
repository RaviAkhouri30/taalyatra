import { AppRoute } from '@shared/enums/app-route.enum';
import { type IEditorSection } from '../models/i-editor-section';
import { ContentPath } from '../models/content-path.enum';
import { EditorTab } from '../models/editor-tab.enum';
import { CONTACT_SECTIONS } from './contact.sections';
import {
  AUDIENCES_HEADING,
  BRAND_SECTION,
  HERO_SECTION,
  PROPOSAL_FORM_HEADING,
  RHYTHM_GAME_HEADING,
  TEAM_HEADING,
  VIDEOS_HEADING,
} from './content.sections';
import {
  EXPERIENCES_SECTIONS,
  GALLERY_SECTIONS,
  SHOWS_SECTIONS,
  TEAM_SECTIONS,
  VIDEOS_SECTIONS,
} from './media.sections';
import { OFFER_SECTIONS } from './offer.sections';
import { THEME_SECTION } from './theme.sections';
import { ACHIEVEMENTS_SECTIONS } from './achievements.sections';
import { PRIVACY_SECTIONS } from './privacy.sections';
import { SHOWS_PAGE_SECTION, TEAM_PAGE_SECTION, VIDEOS_PAGE_SECTION } from './inner-pages.sections';
import { SEO_SECTION } from './seo.sections';
import { CHAT_SECTIONS } from './chat.sections';
import {
  PROPOSAL_ASIDE,
  PROPOSAL_CHOICES,
  PROPOSAL_MESSAGE,
  PROPOSAL_PROMISES,
  PROPOSAL_WORDING,
} from './proposal-form.sections';
import { VISIBILITY_SECTIONS } from './visibility.sections';
import { DRUM_CIRCLE_SECTIONS } from './drum-circle.sections';
import {
  CITIES_SECTION,
  FAQ_SECTION,
  HOW_SECTION,
  INSTAGRAM_SECTION,
  TESTIMONIALS_SECTIONS,
} from './home-lists.sections';
import {
  AUDIENCE_CARDS_SECTION,
  MARQUEE_SECTION,
  PHILOSOPHY_SECTIONS,
  TRUST_SECTION,
} from './home-story.sections';

/** One editor tab: its label and the sections it edits. */
export interface IEditorTabSchema {
  readonly tab: EditorTab;
  readonly label: string;
  /** One line under the page's title, saying what's edited here. */
  readonly description: string;
  readonly sections: readonly IEditorSection[];
}

/**
 * The editor's tabs in menu order. A later release adds a tab by adding an entry and its
 * sections; nothing else changes (ADR-0014).
 */
export const EDITOR_TABS: readonly IEditorTabSchema[] = [
  {
    tab: EditorTab.Hero,
    label: 'Hero',
    description:
      'The top of the home page: the headline, the buttons and the audience tags, then the scrolling words and the trust strip below it.',
    sections: [HERO_SECTION, MARQUEE_SECTION, TRUST_SECTION],
  },
  {
    tab: EditorTab.Offer,
    label: 'Offer',
    description: 'The festival offer: when it shows, and what it says.',
    sections: OFFER_SECTIONS,
  },
  {
    tab: EditorTab.Audiences,
    label: 'Who it’s for',
    description: 'The section about who the sessions are for: its heading and cards.',
    sections: [AUDIENCES_HEADING, AUDIENCE_CARDS_SECTION],
  },
  {
    tab: EditorTab.Experiences,
    label: 'Experiences',
    description: 'The experience cards on the home page, and which one is featured.',
    sections: EXPERIENCES_SECTIONS,
  },
  {
    tab: EditorTab.Shows,
    label: 'Shows',
    description:
      'The show formats: their pictures, details and which one is featured, and the Shows page’s own text.',
    sections: [...SHOWS_SECTIONS, SHOWS_PAGE_SECTION],
  },
  {
    tab: EditorTab.DrumCircle,
    label: 'Drum circle',
    description:
      'The drum circle section on the home page: its About text and picture, facts, objectives and session flow.',
    sections: DRUM_CIRCLE_SECTIONS,
  },
  {
    tab: EditorTab.RhythmGame,
    label: 'Rhythm game',
    description: 'The heading above the rhythm game.',
    sections: [RHYTHM_GAME_HEADING],
  },
  {
    tab: EditorTab.Videos,
    label: 'Videos',
    description:
      'The videos: their YouTube links, titles and order, the section heading, and the Videos page’s own text.',
    sections: [VIDEOS_HEADING, ...VIDEOS_SECTIONS, VIDEOS_PAGE_SECTION],
  },
  {
    tab: EditorTab.Gallery,
    label: 'Gallery',
    description: 'The photos in the home page gallery, and their heading.',
    sections: GALLERY_SECTIONS,
  },
  {
    tab: EditorTab.Philosophy,
    label: 'Our philosophy',
    description: 'Our philosophy: its pillars, goals and journey, and the call to action below it.',
    sections: PHILOSOPHY_SECTIONS,
  },
  {
    tab: EditorTab.Cities,
    label: 'Where we play',
    description: 'The cities you play in, and which are highlighted.',
    sections: [CITIES_SECTION],
  },
  {
    tab: EditorTab.How,
    label: 'How it works',
    description: 'The steps from enquiry to session.',
    sections: [HOW_SECTION],
  },
  {
    tab: EditorTab.Team,
    label: 'Team',
    description:
      'The team members, their photos and details, the section heading, and the Team page’s own text.',
    sections: [TEAM_HEADING, ...TEAM_SECTIONS, TEAM_PAGE_SECTION],
  },
  {
    tab: EditorTab.Instagram,
    label: 'Instagram',
    description: 'The Instagram posts on the home page, with their photos and links.',
    sections: [INSTAGRAM_SECTION],
  },
  {
    tab: EditorTab.Testimonials,
    label: 'Testimonials',
    description: 'The numbers, testimonials and clients on the home page.',
    sections: TESTIMONIALS_SECTIONS,
  },
  {
    tab: EditorTab.Faq,
    label: 'FAQ',
    description: 'The questions and answers near the end of the home page.',
    sections: [FAQ_SECTION],
  },
  {
    tab: EditorTab.ProposalForm,
    label: 'Proposal form',
    description:
      'The proposal form at the bottom of the home page: its heading, promises, choices and wording, the request you receive, and the box beside it.',
    sections: [
      PROPOSAL_FORM_HEADING,
      PROPOSAL_PROMISES,
      PROPOSAL_CHOICES,
      PROPOSAL_WORDING,
      PROPOSAL_MESSAGE,
      PROPOSAL_ASIDE,
    ],
  },
  {
    tab: EditorTab.Achievements,
    label: 'Achievements',
    description:
      'The Achievements page: its numbers, milestones, recognition, press, performances and call to action.',
    sections: ACHIEVEMENTS_SECTIONS,
  },
  {
    tab: EditorTab.Privacy,
    label: 'Privacy policy',
    description:
      'The privacy policy: who to contact, what the site collects, who receives it, how long it’s kept and visitors’ rights.',
    sections: PRIVACY_SECTIONS,
  },
  {
    tab: EditorTab.Business,
    label: 'Business details',
    description: 'Your business name, the tagline under the logo, and the one-line description.',
    sections: [BRAND_SECTION],
  },
  {
    tab: EditorTab.Seo,
    label: 'Search and sharing',
    description:
      'Each page’s title and description, shown in search results, the browser tab and shared links.',
    sections: [SEO_SECTION],
  },
  {
    tab: EditorTab.Contact,
    label: 'Contact & social links',
    description: 'Your phone number, email, address and social profiles, shown across the site.',
    sections: CONTACT_SECTIONS,
  },
  {
    tab: EditorTab.Chat,
    label: 'Chat assistant',
    description:
      'What the chat assistant says on every page: its greeting, quick questions and answers.',
    sections: CHAT_SECTIONS,
  },
  {
    tab: EditorTab.Visibility,
    label: 'Show or hide sections',
    description: 'Switch home sections, pages and the buttons on every page on or off.',
    sections: VISIBILITY_SECTIONS,
  },
  {
    tab: EditorTab.Theme,
    label: 'Theme',
    description:
      'The colours, background, text size and fonts of the whole site, and of this admin once published.',
    sections: [THEME_SECTION],
  },
];

/** Every section in the editor, for checks that look across tabs. */
export const ALL_SECTIONS: readonly IEditorSection[] = EDITOR_TABS.flatMap((tab) => tab.sections);

/**
 * Every section, titled with its tab too ("Team · Section heading"), for lists that name cards
 * away from their tab, such as Review & publish (0017).
 */
export const SECTIONS_WITH_TABS: readonly IEditorSection[] = EDITOR_TABS.flatMap((tab) =>
  tab.sections.map((section) => ({
    ...section,
    title: section.title === tab.label ? section.title : `${tab.label} · ${section.title}`,
  })),
);

const TABS_BY_ID: ReadonlyMap<EditorTab, IEditorTabSchema> = new Map(
  EDITOR_TABS.map((entry) => [entry.tab, entry]),
);

/** Where to go to fix something: a tab, and the card on it. */
export interface IIssueLink {
  readonly tabLabel: string;
  readonly url: string;
  /** The card's heading id, which the page scrolls to. */
  readonly fragment: string;
}

/**
 * @param sectionId An editor section's id.
 * @returns The tab and card that edit it, or `null` when no tab does.
 */
export function issueLink(sectionId: string): IIssueLink | null {
  const entry = EDITOR_TABS.find(({ sections }) => sections.some(({ id }) => id === sectionId));
  return entry
    ? {
        tabLabel: entry.label,
        url: `${AppRoute.Admin}/${entry.tab}`,
        fragment: `card-${sectionId}`,
      }
    : null;
}

/**
 * @param tab A tab, from the route.
 * @returns Its schema, or `undefined` for a tab the editor doesn't have.
 */
export function tabSchema(tab: EditorTab): IEditorTabSchema | undefined {
  return TABS_BY_ID.get(tab);
}

/** Settings cards: they edit site-wide values, not a section you can point at on the page. */
const SETTINGS_PATHS: ReadonlySet<string> = new Set([
  ContentPath.SiteConfig,
  ContentPath.SiteVisibility,
  ContentPath.SiteTheme,
]);

/**
 * The card that edits the page section a preview click landed on (1.11.0): on the current tab if it
 * has one, else the first tab that does. Settings cards are skipped, so the hero opens Hero, not
 * the business details that share its anchor, and so are inner pages' cards (0028): the preview
 * lets the owner click home sections only.
 *
 * @param anchor The section's element id in the site.
 * @param current The tab the owner is on.
 * @returns The tab and card, or `null` when no card edits that section.
 */
export function cardForAnchor(anchor: string, current?: EditorTab): IIssueLink | null {
  const editsIt = ({ sections }: IEditorTabSchema): IEditorSection | undefined =>
    sections.find(
      (section) =>
        (section.anchor as string) === anchor &&
        !SETTINGS_PATHS.has(section.path) &&
        (section.page ?? AppRoute.Home) === AppRoute.Home,
    );
  const here = current === undefined ? undefined : tabSchema(current);
  const entry = here && editsIt(here) ? here : EDITOR_TABS.find((tab) => editsIt(tab));
  const section = entry === undefined ? undefined : editsIt(entry);
  return entry && section ? issueLink(section.id) : null;
}

/** Each page section the preview lets the owner click, with the tab that edits it. */
export const PICKABLE_SECTIONS: ReadonlyMap<string, string> = new Map(
  [...new Set(ALL_SECTIONS.map((section) => section.anchor))].flatMap((anchor) => {
    const link = cardForAnchor(anchor);
    return link === null ? [] : [[anchor, link.tabLabel] as const];
  }),
);
