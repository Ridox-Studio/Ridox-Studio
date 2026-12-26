# Ridox Studio site improvement plan

Status: **built, waiting for review and launch**. Drafted and approved 2026-12-26.

Goal: make the site clearer for visitors and give Google better sitelink
candidates. Sitelinks are automated, so they cannot be guaranteed.

## Decisions

- Improve the current design. Do not switch to the Paper or Noir draft now.
- Menu: Services, Work, Products, About, Blog, Contact. The logo is Home.
- "Studio" is relabelled "Products"; the URL stays `/studio`.
- Process leaves the main menu but stays in the footer, and is linked from
  Services and About.
- One strong `/services` page first. Separate pages per service come later,
  once each has real project proof.

## Phase 1: Pages people look for

- [x] Create a branch
- [x] `/services`: the six services, who each is for, what you get, related
      work, how we work, contact
- [x] `/about`: built from the existing About post, without the "not on this
      page yet" section
- [x] Permanent redirect from `/blog/about-ridox-studio` to `/about`
- [x] Remove the repeated services carousel from `/process`; link to `/services`
- [x] Link both pages from the homepage, footer and sitemap

## Phase 2: Glass pill navigation

- [x] Top-centre glass pill with real links in the server HTML
- [x] After about 80px of scroll, morph into the floating logo button and move
      to the visitor's saved position (bottom right by default)
- [x] Return to the pill at the top of the page
- [x] Mobile: compact pill with logo and Menu button, same full-screen menu
- [x] Move the back control into the pill so it stops covering headings
- [x] Fix the "Home" back button showing on the homepage
- [x] Reduced motion: fade instead of flying. Keyboard: hidden links not focusable
- [x] Solid fallback where glass blur is unsupported
- [x] Update the navigation rules in NEW_WEBSITE.md and BRAND.md

## Phase 3: Titles, headings and structured data

- [x] Process: "How We Work"
- [x] Work: "Our Client Work"
- [x] Studio: "Our Products", with a description that matches RISMS, Cilbup
      and Resurgee
- [x] Blog: "Ridox Studio Blog"; keep "Decisions, not adjectives" as a subline
- [x] Contact: "Contact Ridox Studio"
- [x] Breadcrumb data on the main pages
- [x] Sitemap: real last-changed dates instead of the build time

## Phase 4: UI polish

- [x] Intro: homepage only, once per visit
- [x] Hero: say in plain words what we do
- [x] Plain section headings, for example "What we build"
- [x] Pixel font for small labels only, not buttons or links people must read
- [x] Check contrast and text size on desktop and mobile

## Phase 5: Check and launch

- [x] Lint, tests and production build
- [x] Confirm links, titles and breadcrumbs in the built HTML
- [x] Test desktop, mobile, keyboard and reduced motion
- [x] Open a pull request for review
- [ ] After launch: submit the sitemap and request indexing in Search Console
      (owner)
- [ ] Recheck the "Ridox Studio" search after 2, 4 and 8 weeks
