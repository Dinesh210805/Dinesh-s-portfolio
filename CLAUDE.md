# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this repo is

The personal portfolio of **Dinesh Kumar C**, live at https://dineshkumar-s-portfolio.vercel.app/.
It is a single-page React 19 + TypeScript site built with **Vite 6** and deployed on Vercel.
There is no backend. The only outside service is Web3Forms for the contact form.

It is not Next.js. `next-themes` is in the deps only for its theme provider.

There is **no AI chat assistant anymore**. `components/ChatBot.tsx`, the Gemini key and
`@google/genai` usage are gone. If a doc, comment or memory mentions them, it is out of date.

The full audit of the site (bugs, wording, missing portfolio basics) is in `docs/AUDIT.md`.
Work through that list before adding new features.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (host 0.0.0.0)
npm run build      # production build to dist/
npm run preview    # serve dist/
npx tsc --noEmit   # typecheck; the build does NOT typecheck
```

There is no test runner and no linter. Check changes by running the dev server and looking at
the page in both themes, at phone width and at desktop width.

**Windows build gotcha.** If the shell's cwd is `d:\...` (lowercase drive letter), `npm run build`
fails with `[vite:html-inline-proxy] Could not load D:/.../index.html?html-proxy&inline-css...`.
It is a Vite path-case bug, not a code bug. Run the build from `D:\Projects\Dinesh-s-portfolio`.

## Environment

`.env` (gitignored) holds `VITE_WEB3FORMS_ACCESS_KEY`, read in `components/Contact.tsx`. The same
variable must exist in the Vercel project settings or the contact form fails in production.

`vite.config.ts` still defines `process.env.API_KEY` / `GEMINI_API_KEY`. Nothing reads them;
they are left over from the chat assistant.

## How the page fits together

- `index.tsx` mounts `<App>` inside `next-themes` `ThemeProvider` (`attribute="class"`).
  Dark mode is the `dark` class on `<html>`.
- `App.tsx` decides the page order. The page renders from the first frame; `Preloader` ("The C")
  sits on top: red screen, a ring draws 360°, then an iris closes onto the hero's circled C
  (`#hero-c`). Whether it plays is decided once, before first paint, by the inline script at the
  top of `index.html` (`data-intro` on `<html>`, once per session, home only, not with reduced
  motion). Lenis smooth scroll (`window.lenis`) starts after it ends.
- Routing is a hand-written hash router, `hooks/useHashRoute.ts`:
  - `#/` or any in-page anchor → home
  - `#/work` → `AllWorks`
  - `#/work/aura` → `AuraPage` (custom case study)
  - `#/work/<slug>` → `ProjectPage` (generic, driven by `constants/projects.ts`)
- Home section order: `Hero` → `ProfileHeader` (id `about`) → `Works` → `Achievements` → `Skills` →
  `Services` → `Experience` → `Certifications` → `Contact`. `Footer` is
  `sticky bottom-0` below `main`, so it is revealed as `main` scrolls away.
- **One logo: `components/ui/c-mark.tsx`** (vector ring + C arc, same stroke). Loader, hero C
  and the favicon (`public/c-mark.svg`) all use it; never draw a C another
  way. Its hover spin is the site's one easter egg.
- Intro signals (Preloader -> Hero) live in `lib/intro.ts`, not App state, and the page is a
  memoised `Page`: an App re-render mid-animation dropped 167ms frames. Keep loader motion on
  `transform`/`opacity` in one `useAnimate` timeline.
- `Navbar` (2026-12-03) is a flat bar: the name in mono as the logo (left), five mono links
  centred on the page, Resume + theme toggle + Connect on the right; links are (`NAV_LINKS` in `lib/navigation.ts`), Resume (`RESUME_URL` in
  `constants/profile.ts`, file goes in `public/resume.pdf`), `ThemeToggle` (eclipse icon,
  circular View Transition wipe) and Connect. Below `lg` it is the mark + MENU, which opens
  `MobileMenu`, a full-screen ember sheet portalled to `<body>`.
- Scrolling to a section always goes through `lib/navigation.ts` (`goToSection`). It handles
  jumping from a sub-page back home and then scrolling. Do not call `scrollIntoView` directly;
  Lenis will fight it.
- Per-route `<title>` and description come from `hooks/useDocumentMeta.ts`. Crawlers that don't run
  JS only see the static tags in `index.html`.

### Hero → About portrait travel

`components/HeroPortraitTravel.tsx` flies one `position:fixed` copy of the portrait from
`#hero-portrait-slot` to `#about-portrait-slot` while scrolling. It only runs on desktop
(`min-width: 1024px`) without reduced motion. The `.travel-hide` CSS in `index.html` hides the
in-flow images while it runs.

The one rule that matters: **both slots must keep the same aspect ratio (square since 2026-12-03).** The travel scales
width and height separately, so a different ratio squashes the photo. Change the hero slot height
(`lg:h-[68vh]`) rather than adding a `max-w` or a fixed width.

## Where content lives

All content is hardcoded. Nothing is fetched except logos and AURA's demo videos.

| Content | File |
|---|---|
| Name, title, portrait path (also the favicon) | `constants/profile.ts` |
| Projects (cards, all-work page, detail pages) | `constants/projects.ts` |
| AURA case study text, tool list, demo videos | `components/AuraPage.tsx` |
| Hackathons and honors | `HONORS` in `components/Achievements.tsx` |
| Internships and education | `ENTRIES` in `components/Experience.tsx` |
| Skills | `LOGOS` and `CONCEPTS` in `components/Skills.tsx` |
| Services | `SERVICES` in `components/Services.tsx` |
| Certificates | `CERTIFICATIONS` in `components/Certifications.tsx` |
| SEO tags, Open Graph, JSON-LD | `index.html` |
| Resume source | `resume.tex` (the built PDF is not in the repo) |
| Age shown in the hero | `lib/age.ts`, computed from the birth date |

**Source of truth for facts:** the user's "Resume Master" (Notion, last checked against the project
code on 2026-11-29). Its numbers win over anything on the site or in `resume.tex`. `resume.tex`
in this repo is an older cut and still has claims the master corrected (58 capabilities, 1,081
EcoBot examples, local GGUF/Ollama serving, LLM steering the GA). Don't copy facts from it.

**The same facts are written in several places.** When one changes, change all of them:

- AURA numbers ("50+ tools", "539 devices in 64 countries"): `constants/projects.ts`,
  `components/AuraPage.tsx` (`FACTS`, `useDocumentMeta`, copy), `components/Hero.tsx`,
  `components/ProfileHeader.tsx`, and the meta tags and JSON-LD in `index.html`.
- Email, GitHub and LinkedIn: `ProfileHeader.tsx`, `Contact.tsx`, `Footer.tsx`, `index.html`.
- Job status: `Experience.tsx`, `Contact.tsx`, `Achievements.tsx`. As of 2026-12-03: graduated
  (B.Tech IT, 2026), campus placement at Kaar Technologies with no joining date yet, looking for
  full-time roles and open to freelance work (no freelance clients yet, so never imply past ones).
- Project list: `constants/projects.ts` and the `ItemList` in the JSON-LD.

### AURA accuracy rules

AURA is a real shipped app, so its claims have to stay true. Check them against the AURA README
in `D:\Projects\aura-android-use` (public repo `github.com/Dinesh210805/aura-android-use`):

- It is **free and open source (AGPL-3.0)**. Link the source to `aura-android-use`. Never link
  `aura-live-mcp`; that repo is private and returns 404.
- The site is `https://aura-android-use.vercel.app/`. The old `dinesh210805.github.io/aura-app`
  site is dead. Demo videos and their poster jpgs live under `/media/` on the new site.
- Say "50+ tools". The tool names in `AuraPage.tsx` `TOOLS` follow the README's grouped list.
- "539 devices in 64 countries" is a device count from AURA's install console (29 Nov 2026), not
  a user count. The AURA site's own `install-stats.json` shows a different, older number.
- Developer pairing works on the **same network, or over Tailscale**. Never write "from anywhere".
- Screen perception runs on the phone, but the user's chosen cloud model still receives what it
  needs. Write "no AURA server sees your content", never "nothing goes to the cloud".
- First-run setup includes signing in, so don't write "no account".
- Don't hardcode the version number or APK size. They go stale.

### Other projects

- GravitycARgo's GitHub repo is **private**, so it has no link on the site. Add the link back in
  `projects.ts` and the JSON-LD if it is made public.
- LangLearn is live at `https://dinesh210805-langlearn.hf.space/`.
- StayBot, EcoBot and LangLearn are dated 2024 (the internships), but the code now uses models
  released later (LLaMA 4 Scout, gpt-oss-120b). Don't name post-2024 models in those entries
  until the user decides which parts were built during the internships.

## Styling

- **Tailwind runs from the CDN** (`cdn.tailwindcss.com` in `index.html`). There is no
  `tailwind.config.js` and no PostCSS. The theme is the inline `tailwind.config = {...}` script
  in `index.html`. A class that needs a new colour or font has to be added there, or it renders
  nothing.
- Tokens: `background #050505`, `surface #111111`, `bone #F4F1EA` (the light-mode page colour,
  never pure white), `accent #CCFF00`. Fonts: `Syne` (display), `Manrope` (body),
  `JetBrains Mono` (labels). `Space Grotesk`, `Great Vibes` and `Playfair Display` are loaded but
  barely used.
- Light-mode colour is set on the page wrappers (`App.tsx` root and each route's `main`). Sections
  stay transparent.
- **Three reds/accents are in use and nothing ties them together:** lime `#CCFF00` (focus ring,
  selection, navbar hover), crimson `#DC143C` (footer "CONNECT", scroll-to-top) and AURA red
  `#A31621` (AURA page only, meaning "enforced in code"). None of the reds is a Tailwind token,
  so they are written inline as hex. Ask before adding a fourth.
- **Layout grid: `lib/grid.ts`** (4 / 8 / 12 columns inside the `px-6 md:px-12` gutter). Place
  elements on its column lines; Ctrl/Cmd+G draws it. Measure in the browser (edges, shared top
  lines, font side-bearings) and check at the user's laptop viewport **1400×710**, a phone width,
  and both themes before calling layout work done. The hero is built on it: its `CAP_OFFSET`, `D_BEARING` and
  `NAME_WIDTH` constants are measured Syne metrics; the name's size is derived so the C ends on
  the col 6 line. Re-measure them if the name's font, weight or tracking changes.
- Red is `ember #DD3123` with black type, used sparingly (the intro now; one full-red section
  later). It is meant to replace crimson.
- Every section heading uses `components/ui/section-heading.tsx`, the same size as the hero name.
  Sections use the hero gutter `px-6 md:px-12` so their left edge lines up with the "D".
- `lib/utils.ts` has `cn()` (clsx + tailwind-merge).
- Animation is Framer Motion. Stick to `transform` and `opacity`. Respect `useReducedMotion()`;
  most components already do.
- The cursor is custom (`components/Cursor.tsx`). The native cursor is hidden with `cursor: none`
  on pointer devices only. Add `data-cursor-text="View"` and `data-cursor-variant="bubble"` to an
  element to get the label bubble.
- The grain texture data-URI (`GRAIN`) is copy-pasted into about ten files. If you touch it,
  move it to one shared constant rather than adding another copy.

## Dead code: don't fix these

Checked 2026-12-03 by grepping for importers. If you are editing one of these, the site never
loads it:

- `components/DesignGrid.tsx`: removed from the page in July. The old CLAUDE.md described it as
  live; it isn't.
- `components/Scene.tsx` (Spline), `components/VideoBackground.tsx`,
  `components/SectionTransition.tsx`, `components/ui/scramble-text.tsx`
- `components/Marquee.tsx` and `components/ui/scroll-tape.tsx`: imported in `App.tsx` but the
  `<Marquee />` line is commented out.
- Unused packages: `@google/genai`, `@react-three/fiber`, `@react-three/drei`,
  `@splinetool/react-spline`, `@splinetool/runtime`, `@motionone/utils`. `three` is now unused too: the
  preloader no longer uses `components/ui/dotted-surface.tsx`, which is dead.
- In `index.html`: the `<script type="importmap">` (esm.sh URLs; Vite ignores it and warns), the
  `spline-viewer` script tag (loads on every visit for nothing), and the `transparenttextures.com`
  noise image.
- `galleryassets/` (17 MB) is a duplicate of images in `public/`. About 20 files in `public/` are
  never referenced (list in `docs/AUDIT.md`). The root `*.png` screenshots, `.playwright-mcp/`
  and `2026-06-30-*.txt` are leftovers from past sessions.

To re-check later: `grep -rl "from './X'" components App.tsx` for each file, and
`grep -rF "<filename>" components constants index.html` for each image.

## Comments that lie

Read the code, not the comments. Known wrong ones:

- `HeroPortraitTravel.tsx` header says the frames are `rounded-[28px]` and that it rotates. They
  are square, and `ARC_DEGREES = 0`.

## Dev-only tools

`components/AlignGuides.tsx` draws alignment lines around any element with `data-guide`. Toggle it
with `SHOW_ALIGN_GUIDES` in `lib/dev.ts` or with Ctrl/Cmd+G. Ship with the flag `false`.

## Writing copy for this site

The site is read by recruiters and engineers. Write like a person talking, not like a landing page.

- Short, concrete sentences. Say what was built, what it does and a real number.
- Don't reuse these words; they already appear too often: "actually", "holds up",
  "ship/shipped", "real", "not just", "end to end", "demo".
- Avoid the "Not X — Y" pattern and long chains of em dashes.
- No made-up drama ("I architect intelligent systems", "Zone Identity", "System Initializing").
- Every claim must be true today. Check dates and status against `resume.tex` and the user.

## Working style in this repo

- Commit only when asked. Stage exact paths, never `git add .`. The repo already has junk files
  that should not be added again.
- Images go in `public/` and are referenced by root path (`/name.jpg`). Names are inconsistent
  (spaces, `.JPG`, `.jpeg`); match the exact name. Compress before adding. Most current images are
  1.5 to 2.5 MB, which is too heavy.
- `@/*` maps to the repo root (`tsconfig.json` and `vite.config.ts`).
- Components are PascalCase `.tsx` in `components/`, with small UI pieces in `components/ui/`.
  One component per file, default export.
