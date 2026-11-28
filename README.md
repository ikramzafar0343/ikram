# Ikram Zafar — Portfolio v3 (black & white)

One-page portfolio built on Next.js 16 (App Router, static export), React 19, strict TypeScript, Tailwind CSS v4, Lenis and the Nourd font. Motion is CSS-driven: one shared IntersectionObserver, one scroll-progress hook, and only transform, opacity, clip-path and stroke animations. Every effect respects `prefers-reduced-motion`.

## What's in it

| Section | What it does |
|---|---|
| Boot terminal | A typed boot sequence opens the site. You can type real commands, or press Enter / "Launch site" to curtain-wipe into the page. Shown once per session. |
| Console | ⌘/Ctrl+K, the backtick key, or the Terminal buttons reopen it. Commands: help, about, work, open <name>, experience, skills, contact, email, cv, clear, exit. Tab completes, ↑/↓ recalls history, and tappable chips cover mobile. |
| Header | The owner's handwritten signature (traced to SVG), written on from left to right with a drawn swoosh. |
| Hero | Letter-by-letter masked name (one line on phones), a monochrome portrait wrapped by an animated ribbon, a floating code card and odometer stats that roll up from 0. |
| Stack | Real monochrome tech logos on a marquee (Simple Icons, CC0). |
| Services | Four reference-style cards. On hover (or in view on touch screens) the light cards flood to black and reveal their own animated illustration. |
| Work | 11 live sites. Each mockup scrolls the site's full-length capture on hover/focus. Includes icon filter chips, real stack logos and a **Live demo** button. |
| Process | AnimatedPath-style dashed curve with a looping light trail through four steps, on desktop and as an S-curve on mobile. |
| Experience | "Less noise. More shipped." fills from outline to solid on scroll. MdmHost (Full Stack Developer) and GreenTech Agency (Director) are shown as current roles, followed by the earlier timeline. |
| Contact | Masked headline, a paper plane on a drawn flight path, a validated form (FormSubmit) and brand-icon social links. |

## Edit content

Edit content in `src/content/`:

| File | Contents |
|---|---|
| `profile.ts` | Profile and social links |
| `projects.ts` | Showcase entries. `show: false` hides a project; `mobile: true` shows its phone mockup. |
| `career.ts` | Roles, services, process steps and stack |

Hidden for now (`show: false`), until you confirm they're your builds or the site comes back up:
- nk.studio
- brandium.nl
- orbix.studio (it wasn't loading)

## Screenshots

Desktop screenshots in `public/projects/<slug>-desktop.webp` are 1280×661 WebP, taken from the live sites on 28 Nov 2026. For phone mockups, add 390×844 captures as `<slug>-mobile.webp` and set `mobile: true` on the project.

## Run it

```bash
npm install
npm run dev            # http://localhost:3200
npm run build          # static site in out/  (Vercel-ready, see vercel.json)
```

## Checks (28 Nov 2026)

| Check | Result |
|---|---|
| `npm run check` (300-line limit, ESLint with 0 warnings, tsc, build) | Pass |
| Initial JS | **146.2 KiB gz** of a 150 KiB budget |
| HTML | 60.5 KiB gz |
| Throttled mobile lab (390×844, 1.6 Mbps, 150 ms RTT, 4× CPU) | LCP 1.17 s, CLS 0 |
| `tests/smoke.cjs` (17 checks) | All pass |
| axe-core WCAG 2.2 AA | 0 violations |

The smoke checks cover:
- The boot sequence and help command
- Enter to launch, and the per-session skip
- ⌘K, Tab completion, history and Escape in the console
- The Travel filter, and Live demo links on all 11 projects
- Form error focus
- No console errors
- No overflow at 360 px
- Mobile menu anchors

The test scripts need Playwright and axe-core: `npm i -D playwright axe-core`.

**Not done:** Safari and Firefox runs, a screen-reader pass, and field (real-user) data.

## Licences

Brand marks come from Simple Icons (CC0 1.0). The LinkedIn mark is from Font Awesome Free (CC BY 4.0). Regenerate them with `node scripts/extract-icons.mjs <react-icons dir> src/shared/ui/brandIcons.ts`.
