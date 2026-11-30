# 01 · Inception — Videos that play on the site (2.17.0)

## Problem / goal

The owner listed four problems with the public site (2026-11-28). A walk through the code confirmed each one:

- **Instagram posts are typed in by hand.** The home Instagram section shows six posts entered in the editor. All six,
  and the Follow button, still point at the bare `https://www.instagram.com/` placeholder. New reels never appear on
  the site unless someone copies them in.
- **Videos leave the site.** Every video card (home teaser, Videos page) is a plain link to YouTube, and every
  Instagram card is a link to Instagram. A visitor who taps one leaves Taal Yatra.
- **Instagram opens in the same tab.** No link to Instagram opens in a new tab: the Follow button, the post cards, the
  Gallery's "more" link, and the social icons in the top bar. Visitors lose their place on the site.
- **Team photos.** The home teaser lays a dark gradient over the bottom of every photo, behind the name and role. The
  Team page shows the photo with no overlay. The owner wants clean photos, with the overlay shown only on hover
  (desktop) or tap (phone).

**Goal:** the newest Instagram posts reach the site on their own, every video plays inside its card without leaving
the site, links to other sites open in a new tab, and team photos are clean until someone hovers or taps.

## User stories

- **As the owner, I want my newest Instagram posts on the site automatically**, so it never looks out of date and I
  don't copy posts by hand.
- **As a visitor, I want a video to play right where I tap it**, so I can watch without leaving the site.
- **As a visitor, I want Instagram and other outside links to open in a new tab**, so the site stays open behind them.
- **As a visitor, I want to see team members' faces clearly**, with their name and role when I hover over or tap a
  photo.
- **As the owner, I want to know if the Instagram sync has stopped**, and why, before visitors notice.

## Acceptance criteria

**New tab (a fix, can ship first as 2.16.1)**

- [ ] Given any link to another site (Instagram, YouTube, WhatsApp, the footer credit), when it is clicked, then it
      opens in a new tab with `rel="noopener noreferrer"`. Links within the site open in the same tab.
- [ ] Given a screen reader, then each of those links says it opens in a new tab.

**Team photos**

- [ ] Given the home teaser or the Team page, then each photo shows with no overlay.
- [ ] Given a mouse, when it hovers over a photo, then an overlay fades in with the name and role. Given a phone, when
      a photo is tapped, then the overlay shows, and a second tap or a tap on another photo hides it. Given a keyboard,
      when a photo gets focus, then the overlay shows.
- [ ] Given a screen reader, then each member's name and role are read whether or not the overlay is shown.
- [ ] Given `prefers-reduced-motion`, then the overlay appears without the fade or zoom.

**Videos play in the card**

- [ ] Given a video card with a YouTube video address, when it is tapped, then the thumbnail turns into the YouTube
      player in that card and starts playing, from `youtube-nocookie.com`.
- [ ] Given a card whose address is not a single video (a channel link, like today's `@YOUR-CHANNEL` placeholder), then
      it opens in a new tab as before.
- [ ] Given a page with video cards, then no player loads until a card is tapped. The Lighthouse scores and the
      `angular.json` budgets stay where they are.
- [ ] Given a playing video, when another card is tapped, then the first one stops.

**Instagram sync**

- [ ] Given the sync is set up, then every 6 hours the latest 6 posts from the Instagram account replace the section's
      posts: thumbnail, caption (trimmed to the editor's limit) and link.
- [ ] Given a reel, when its card is tapped, then the reel plays in the card, on iPhone too (`playsinline`). Given a
      photo post, when its card is tapped, then the post opens on Instagram in a new tab.
- [ ] Given the Follow button, then it links to the account's real profile address taken from the sync.
- [ ] Given Instagram is down or the token has run out, then the site keeps the last posts it had, and the admin
      dashboard shows "Instagram sync stopped" with the reason and when it last worked.
- [ ] Given the owner turns the sync off in the editor, then the posts typed into the editor are shown again, as
      today.
- [ ] Given the changes, then axe finds no WCAG 2.2 AA violations on the home, Team and Videos pages, on three sizes,
      and the visual baselines are re-recorded for the changed sections only.

## Units of work

1. **New tab:** a shared `appExternalLink` directive that adds `target="_blank"`, `rel="noopener noreferrer"` and a
   hidden "(opens in a new tab)" to links that leave the site. It is used on every external link. This can be
   released on its own as **2.16.1**.
2. **Team overlay:** one presentational `team-photo` component, used by the home teaser and the Team page, with the
   hover, tap and focus overlay.
3. **Play in the card:** the video card gets a play state. Tapping swaps the thumbnail for a YouTube player (an
   `iframe`, created only on tap). A pure `YouTubeId` parser decides whether a URL can play in the card or falls back
   to a new tab.
4. **Instagram reels in the card:** an Instagram post gains `mediaType` and an optional `video` (Cloudinary). The card
   plays a reel in a native `<video>` and opens a photo post on Instagram.
5. **Instagram sync:** a scheduled GitHub Actions workflow (every 6 hours, and on demand) runs a sync job. It reads the
   latest media from the Instagram API, copies the reels and thumbnails to Cloudinary, and writes the posts, the
   profile address and a sync status to Firestore. Each run refreshes the 60-day Instagram token. Logic lives in
   `api/src/lib` (RxJS, ≥ 90 % tests) and is run by the workflow. **ADR-0022.**
6. **Admin:** a "Sync from Instagram" switch on the Instagram section, and a dashboard card in "Needs you" when the
   sync has stopped.
7. **Rules, tests and records:** a rules change so only the sync account writes the status and token documents,
   `npm run test:rules`, unit tests, e2e on three sizes with axe, docs and diagrams, CHANGELOG, release **2.17.0**.

## Risks & open questions

- **Scheduled jobs can't run in our API.** Azure Static Web Apps' managed functions take only HTTP calls, not timers.
  Mitigation: the schedule runs in GitHub Actions, which the repo already uses for deploys. It is free at this size.
  A separate Azure Function App would also work but costs more and needs its own deploys. ADR-0022 records the choice.
- **Instagram setup is on the owner.** It needs a **professional (Business or Creator) account**, which is free to
  switch to in Instagram's settings, plus a Meta developer app and a first token. You weren't sure about either. I'll
  write the steps in `05-operations.md`, and units 1–4 don't wait on them.
- **Video addresses from Instagram expire after a few days.** That's why unit 5 copies each reel to Cloudinary. The site
  then plays it from our own media library at a stable address. Old reels are deleted when they drop out of the latest
  6, which keeps the Cloudinary free plan's storage small.
- **Two new secrets in GitHub:** a Firebase service account for writing to Firestore, and the Cloudinary API secret. The
  Instagram token lives in a Firestore document that the rules close to everyone but that account. No secret reaches
  the browser (§10).
- **The sync writes live content without a publish.** The approvals flow (ADR-0018) is for people. The sync writes only
  `posts`, `profileUrl` and its status, and each run is recorded in the publish history so it can be undone.
- **Team names on phones are hidden until tapped.** That was your choice. Screen readers still read them, and the
  Team page keeps each bio below the photo.
- **The video placeholders.** Today every video is the `@YOUR-CHANNEL` link, so nothing will play in the card until real
  video addresses are entered in the editor. Until then the cards open YouTube in a new tab.
- **Open: posts to show.** I've assumed the latest 6 posts, reels and photos both, as the section works today. Say if you
  want reels only, or a different number.
- **Open: reels on the Videos page.** I've assumed reels show only in the Instagram section, not on the Videos page.

---

**Approval:** ☑ Approved by Ravi Akhouri on 2026-11-28, with the open questions as assumed (the latest 6 posts, reels
and photos; reels in the Instagram section only). Unit 1 goes first, as 2.16.1.
