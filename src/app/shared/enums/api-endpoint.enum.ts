/**
 * Backend paths. Each mirrors a key path in `fake-db.json` and, later, a Firestore document path,
 * so switching backends needs no change in feature services.
 */
export enum ApiEndpoint {
  HomeHero = 'home/hero',
  HomeMarquee = 'home/marquee',
  HomeTrust = 'home/trust',
  HomeOffer = 'home/offer',
  HomeAudiences = 'home/audiences',
  HomeExperiences = 'home/experiences',
  HomeShows = 'home/shows',
  HomeDrumCircle = 'home/drumCircle',
  HomeRhythmGame = 'home/rhythmGame',
  HomeVideos = 'home/videos',
  Videos = 'videos',
  HomeGallery = 'home/gallery',
  Gallery = 'gallery',
  HomePhilosophy = 'home/philosophy',
  HomeMidCta = 'home/midCta',
  HomeCities = 'home/cities',
  HomeHow = 'home/how',
  HomeTeam = 'home/team',
  Team = 'team',
  HomeInstagram = 'home/instagram',
  HomeProof = 'home/proof',
  HomeFaq = 'home/faq',
  HomeContact = 'home/contact',
  HomeAssistant = 'home/assistant',
  /** Show formats, shared by the home teaser and the Shows page (ADR-0011). */
  ShowFormats = 'showFormats',
  PagesVideos = 'pages/videos',
  PagesTeam = 'pages/team',
  PagesShows = 'pages/shows',
  PagesAchievements = 'pages/achievements',
  /** The privacy policy's text (0032). */
  PagesPrivacy = 'pages/privacy',
  PagesAdmin = 'pages/admin',
  /** Site-wide content: brand, contact details, social links, promotion. */
  SiteConfig = 'site/config',
  /** Which home sections, inner pages and site widgets are switched on (ADR-0015). */
  SiteVisibility = 'site/visibility',
  /** The site's colours, background, text and fonts (0021, ADR-0019). */
  SiteTheme = 'site/theme',
  /** Proposal requests from the contact form (create-only collection). */
  Proposals = 'proposals',
  /** Anonymous speed reports from real visits (0012). */
  Vitals = 'vitals',
  /** Anonymous visits, one per opening of the site in a tab (0018). */
  Visits = 'visits',
}
