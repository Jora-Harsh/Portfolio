# Portfolio Update Output - Hero Portrait and Technology Badges

**Status:** Complete and verified. Harsh's portrait now sits in the hero with
five technology icons (React, Next.js, TypeScript, Node.js, MongoDB) around
its edges. `npm run lint` and `npm run build` both exit 0, and the final
browser verification run reports **0 failures**. Changes are **not
committed**; the working tree holds 5 modified files and 2 new project files
(plus this report).

**Scope delivered**

- Portrait photo in the hero: on the right from 1024px up, centered below the
  hero buttons on smaller screens; never stretched or cropped.
- Five small monochrome technology icons on solid round backgrounds that
  follow the light/dark theme.
- Icons sit around the photo edges (768px and up). They move out from behind
  the photo once on load, then stay still; on hover or keyboard focus they
  lift slightly and show the technology name.
- On phones (below 768px) the icons are a single static row below the photo
  with their names visible and no movement.
- Only `transform` and `opacity` are animated; `prefers-reduced-motion` is
  respected; no looping, orbiting or glow.
- Existing hero text, buttons and every other section are unchanged; no
  contact form was added back.

---

## 1. What changed

| File | Status | Change |
| --- | --- | --- |
| `public/harsh_portrait.png` | New (untracked) | Portrait source, 1087 x 1447 px (3:4), 2,140,267 bytes. |
| `components/hero/HeroPortrait.tsx` | New (untracked) | Server component: `next/image` portrait + 5-icon badge list. No client JS. |
| `components/hero/Hero.tsx` | Modified (+26 / -21) | Two-column hero grid; existing text block kept in `.hero-enter.min-w-0` with the same 4 direct children; `<HeroPortrait />` added as sibling. |
| `app/globals.css` | Modified (+177 / -0) | Portrait, badge, tooltip, load animation, hover/focus, phone-row and reduced-motion styles (plus `@keyframes tech-badge-out`). |
| `content/profile.ts` | Modified (+1 / -0) | Added `hero.tech: ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"] as const`. |
| `package.json` | Modified (+2 / -1) | Added `react-icons` `^5.7.0`. |
| `package-lock.json` | Modified (+11 / -1) | Lockfile entry for `react-icons` 5.7.0 (0 vulnerabilities reported by npm). |
| `PHOTO_OUTPUT.md` | New (untracked) | This report. Not covered by `.gitignore` (which ignores `PHASE*_OUTPUT.md`), so it appears as untracked. |

- `HEAD` is still `7abac8e Remove unused screenshots`; nothing was committed.
- **Test helpers outside the repo** (in
  `C:\Users\ADMIN\AppData\Local\Temp\opencode`): `photo-verify2.mjs`
  (main final harness), `photo-preload-final.mjs`, `photo-rest-shots.mjs`,
  earlier probe scripts, output logs and screenshot folders
  `shots-photo-final`, `shots-photo-rest`. None are part of the project.
- No other section, route, token or dependency was touched.

### How it is built

- **Photo:** `next/image` with `src="/harsh_portrait.png"`, `alt="Harsh Jora"`,
  `width={1087}`, `height={1447}`, `preload` (Next 16's non-deprecated
  replacement for `priority`), `sizes="(min-width: 1280px) 360px, (min-width: 1024px) 320px, (min-width: 768px) 288px, (min-width: 640px) 256px, 240px"`,
  classes `h-auto w-full rounded-3xl ring-1 ring-line-soft`. Aspect ratio is
  never overridden and `object-fit` stays `fill` with matching intrinsic
  size, so nothing is stretched or cropped.
- **Layout:** `.page-container` grid with
  `lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22.5rem] xl:gap-x-20`.
  Below 1024px the grid is one column, so the photo (wrapped at
  240/256/288/320/360px by breakpoint) sits below the buttons.
- **Icons:** `react-icons/si` (`SiReact`, `SiNextdotjs`, `SiTypescript`,
  `SiNodedotjs`, `SiMongodb`), rendered at 20px with `aria-hidden="true"`.
  Each badge is a 44px circle using `background-color: var(--fg)` and
  `color: var(--bg)`, so light mode is dark circle / white icon and dark mode
  is light circle / black icon. Badge order in `profile.hero.tech` also drives
  the stagger through `--badge-order`.
- **List markup:** `<ul aria-label="Technologies" role="list">` with one
  focusable `<li class="tech-badge" tabindex="0">` per technology; the name
  lives in `.tech-badge-label` so it is both the tooltip text and the
  accessible text.
- **768px and up:** badges are absolutely positioned on the photo edges
  (React top-left, Next.js top-right, TypeScript mid-left, Node.js lower-right,
  MongoDB bottom-center). Load animation is `tech-badge-out`, 560ms
  `cubic-bezier(0.22, 1, 0.36, 1)` with `backwards` fill and delays
  140/195/250/305/360ms; it fades and moves each badge from inside the photo
  area (`scale(0.72)` plus a per-badge inward offset) to its final spot once.
  Hover/focus lifts the badge `translateY(-0.25rem)` and fades/slides in the
  name tooltip above it. Keyboard focus adds a 2px accent outline with 4px
  offset on the circle.
- **Below 768px:** the same list is a centered, non-wrapping flex row below
  the photo; labels sit under the circles, always visible (opacity 1), with
  no animations, transitions or transforms on hover/focus.
- **Reduced motion:** at 768px and up the load animation, transitions and
  hover lift are disabled; the tooltip still appears instantly on hover or
  keyboard focus. On phones everything is already static.

---

## 2. Verification performed

### Lint and build (final code, after the last edit)

- `npm run lint` - exit 0, no warnings or errors.
- `npm run build` - exit 0. Next.js 16.5.3 compiled and prerendered the four
  static routes: `/`, `/_not-found`, `/icon.svg`, `/opengraph-image`.
- A fresh production server (`next start -p 3123 -H 127.0.0.1`) was started
  after the final build and all browser checks below ran against it. The
  server was stopped afterwards.

### Main automated check - `photo-verify2.mjs` (0 failures)

Run with headless Chrome via CDP against the production server. The final run
covered:

1. **Viewport metrics - 1440, 1280, 1024, 768, 375, 320px, light and dark** -
   all pass:
   - No horizontal overflow at any width (`documentElement.scrollWidth`
     equals viewport width; 1440/1280/1024/768/375/320).
   - Photo renders at natural 3:4 proportions (rendered aspect
     0.7507-0.7515 against 1087/1447 = 0.7512), 24px border radius, not
     `object-fit: cover`, `width`/`height` attributes 1087/1447.
   - Photo position: 1440 - x 880, y 227.5, 360 x 479.1; 1280 - x 800,
     y 227.5, 360 x 479.1; 1024 - x 664, y 188.1, 320 x 425.8;
     768 - x 240, y 519.3, 288 x 383.3; 375 - x 67.5, y 498.5,
     240 x 319.7; 320 - x 40, y 525.2, 240 x 319.7.
   - 1024px and up: photo is to the right of all hero text. 768px and below:
     photo is below the buttons, and on phones the badge row is below the
     photo.
   - Exactly one `<link rel="preload" as="image">` with `imagesrcset` and
     `imagesizes` for the portrait; the image request made matches the
     preloaded candidate (single portrait request; `w=384` at
     1440/1280/1024/768 dpr1, `w=256` at 375/320 dpr1).
   - Hero text unchanged: still 4 direct `.hero-enter` children, eyebrow,
     `h1` "Harsh Jora", lead "I build full-stack web applications with React,
     Next.js and Node.js.", buttons "View projects" (`#projects`) and
     "Download resume" (`download`). No `<form>` on the page.
   - No badge circle overlaps any hero text at any width.
   - Pixel check on the source image: badge circles overlapping the
     face/hair band (rows 18%-74% where saturation > 22 or luminance < 120)
     = **0 pixels for every badge** at 1440, 1280, 1024 and 768. MongoDB
     intentionally overlaps the lower suit edge; Node.js only the right
     background/edge.
   - Phones (375 light/dark, 320 light): five badges in one row in the
     correct order, labels visible (`opacity: 1`), no animations, no
     transform change on hover or focus, row fully inside the viewport.
     Label gaps are 17.1 / 11.1 / 9.5 / 9.5px; row spans x 47-328.1 at 375
     and x 19.5-300.6 at 320.

2. **Load animation** - all pass:
   - Five `tech-badge-out` animations, 1 iteration each, 560ms duration,
     `backwards` fill, delays 140/195/250/305/360ms (a browser floating-point
     remainder of `305.00000000000006` is from the CSS `calc()` and is
     within tolerance).
   - Inspected keyframes: `tech-badge-out` animates only `opacity` and
     `transform`. The existing `hero-enter` keyframes are also still only
     `opacity` and `transform`, with delays 0/50/100/150ms, 560ms, 1
     iteration.
   - Slow-motion (0.2x) frames: at animation time 133ms all badges are
     opacity 0 at `scale(0.72)` with inward offsets; at 347ms they are
     staggered 0.90 / 0.80 / 0.61 / 0.31 / 0; by 817ms all are opacity 1 and
     settling to rest. Screenshots confirm the badges emerge from behind the
     photo edges.
   - Normal-speed fresh load: first mid-flight sample at 324ms
     `[0.42, 0.04, 0, 0, 0]`; fully visible by ~887ms; all badge animations
     gone by 1077ms; 0.9s later still 0 badge animations, all opacity 1,
     transform `none`. Nothing loops; labels stay hidden throughout the
     load animation.
   - After restoring playback rate, badge animations = 0 and all badges stay
     at opacity 1 / transform `none`.

3. **Reduced motion - 1440, 1024, 768 and 375** - all pass:
   - Zero running animations, `animation-name: none`,
     `transition-property: none`, badges at rest (transform `none`,
     opacity 1), labels hidden at rest on tablet/desktop and visible on
     phones.
   - Hover on Next.js: badge transform stays `none`, tooltip becomes opacity
     1 fully inside the viewport. Keyboard focus on React at 1440: tooltip
     shown, accent outline present, no lift. Phone 375: no animations, all
     labels opacity 1, transforms `none`.

4. **Hover tooltips - all 5 badges at 1440 light, 1440 dark, 1024 light,
   768 light** - all pass:
   - Each hovered badge lifts exactly 4px (`matrix(1, 0, 0, 1, 0, -4)`),
     tooltip reaches opacity 1 with the correct name, stays inside the
     viewport, never overlaps hero text, and covers 0 face/hair pixels.
     Tooltip colours follow the theme: light `rgb(29, 29, 31)` on white text;
     dark `rgb(245, 245, 247)` on black text. All return to rest (transform
     `none`, labels opacity 0) after the pointer leaves.

5. **Keyboard - 1440 light/dark, 768 light, phones** - all pass:
   - Tab order: Skip to content -> Harsh Jora -> Projects -> About -> Contact
     -> View projects -> Download resume -> the 5 badges in order (React,
     Next.js, TypeScript, Node.js, MongoDB) -> project live links.
   - Each focused badge shows its tooltip, the 2px accent outline
     (light `rgb(0, 102, 204)`, dark `rgb(41, 151, 255)`) and the 4px lift;
     state clears when focus moves on.
   - Phones: badges receive focus with the accent outline, label visible, no
     transform change.

6. **Accessibility tree and contrast** - all pass:
   - AX tree contains one `image` node named "Harsh Jora", one `list` named
     "Technologies" with five list items whose names are exposed as text
     (React, Next.js, TypeScript, Node.js, MongoDB). No focusable element
     lacks an accessible name.
   - Icon/circle contrast: light 16.83:1 (`rgb(29, 29, 31)` vs white), dark
     19.29:1 (`rgb(245, 245, 247)` vs black); icons render at 20x20.

7. **Console and network** - all pass: zero console messages, warnings or
   exceptions and zero failed requests or HTTP responses >= 400 across all
   navigations in the run.

### Fresh-profile preload test - `photo-preload-final.mjs` (12/12 pass)

Each case used a brand-new browser context (fresh cache, its own target), so
the image element never inherited a previous viewport's candidate:

| Viewport | DPR | Mobile | Selected image | Requests | Warnings |
| --- | --- | --- | --- | --- | --- |
| 375 x 812 | 1 | yes | `w=256` | 1 | 0 |
| 375 x 812 | 1 | no | `w=256` | 1 | 0 |
| 375 x 812 | 2 | yes | `w=640` | 1 | 0 |
| 375 x 812 | 3 | yes | `w=750` | 1 | 0 |
| 430 x 932 | 3 | yes | `w=750` | 1 | 0 |
| 768 x 1024 | 1 | no | `w=384` | 1 | 0 |
| 768 x 1024 | 2 | yes | `w=640` | 1 | 0 |
| 1024 x 768 | 1 | no | `w=384` | 1 | 0 |
| 1024 x 768 | 2 | no | `w=640` | 1 | 0 |
| 1280 x 900 | 1 | no | `w=384` | 1 | 0 |
| 1440 x 900 | 1 | no | `w=384` | 1 | 0 |
| 1440 x 900 | 2 | no | `w=750` | 1 | 0 |

In every case exactly one portrait request was made, it matched the preloaded
candidate (single `<link rel="preload" as="image">` with `imagesrcset` /
`imagesizes`), and there were no warnings or failed requests.

### Visual review and screenshots

- `shots-photo-final` (from `photo-verify2.mjs`): phone full-hero captures
  at 375 light, 375 dark and 320 light confirm the icon row sits below the
  photo with every label readable and separated. Hover captures (1440 light
  Node.js, 1440 dark TypeScript, 1024 light Node.js, 768 light React),
  keyboard focus captures (1440 light React/MongoDB, 1440 dark TypeScript,
  768 light MongoDB), reduced-motion hover/focus captures and slow-motion
  load frames (hidden, emerging, mid, late, final) were reviewed and show the
  badges, tooltips and ring in the intended positions.
- `shots-photo-rest`: plain viewport captures taken after a fresh load at
  1440 light, 1440 dark, 1280 light, 1024 light, 1024 dark, 768 light and
  768 dark confirm the badges are visible at rest around the photo and the
  dark-mode circles invert correctly.

### Defect found and fixed during verification

- Initial phone layout let flex items shrink to 44px while the nowrap labels
  overflowed, so labels ran together at 375px and 320px
  ("Next.jsTypeScriptNode.jsMongoDB"). Fixed in `app/globals.css` by
  removing the base `min-width: 2.75rem` from `.tech-badge` (the 768px-and-up
  block already sets the fixed 2.75rem width) and using a 0.5rem row gap.
  The rebuilt site was re-verified; labels now have 9.5-17.1px gaps and the
  row fits inside 320px.
- The badge list was given an explicit `role="list"` because `list-style:
  none` can drop list semantics in some browsers even with `aria-label`.
- No other product defects were found after that fix.

---

## 3. Errors and warnings

- **No product errors or warnings remain.** `npm run lint` and
  `npm run build` pass cleanly; the final verification harness reports 0
  failures; fresh-load tests show no console warnings and no failed requests.
- **Harness-only artifacts** (not site issues):
  - `img.naturalWidth`/`naturalHeight` are density-corrected by responsive
    `srcset` (e.g. 359 x 479 for a `w=384` candidate), so aspect ratio and
    the 1087/1447 attributes are checked instead of raw natural dimensions.
  - Same-tab navigation across different emulated viewports/DPRs can make
    Chrome reuse a previous image candidate and emit a "preloaded but not
    used" warning. The fresh-profile test above shows this does not happen on
    real loads at any of the 12 tested combinations; the final verification
    uses a fresh browser context per load.
  - `document.getAnimations()` keeps finished `.hero-enter` animations
    because of `fill: both`; animation checks filter by `playState ===
    "running"` or by badge animation name.
  - Suspending/seeking CSS animations through CDP does not paint animated
    layers in screenshots; load animation frames were captured with 0.2x
    playback rate instead.
  - Keyboard focus checks wait at least 330ms for the 170ms transitions.
  - Full-page screenshots using CDP `captureBeyondViewport` with a clip
    taller than the viewport omitted the static badges in headless captures;
    plain viewport screenshots (`shots-photo-rest`) show them correctly at
    rest, and hover/focus/viewport-clipped captures show them as well.
  - Hover/focus screenshots at 1440 are full-viewport captures; phone
    full-hero captures use a tall clip and rendered correctly.
- **Informational:**
  - `public/harsh_portrait.png` is 2.14 MB. The page never serves the raw
    file at full size: `next/image` serves resized, optimized variants (the
    `w=384` variant loaded in tests was 11,024 bytes).
  - `.gitignore` ignores only `PHASE*_OUTPUT.md`; `PHOTO_OUTPUT.md` is not
    ignored and is untracked.

---

## 4. How to test

Local checks:

1. `npm run lint` and `npm run build` should both exit 0;
   `npm start` serves the production build on `http://localhost:3000`.
2. **Load animation (desktop/tablet, 768px and up):** hard-reload the page
   (normal motion). The five icons should start hidden behind the photo edges
   and stagger outward once within roughly the first second, then stop moving.
   Reload again: the same one-time entrance repeats. Nothing orbits, loops or
   glows.
3. **Hover and focus (desktop/tablet):** hover each icon; it lifts 4px and a
   label with the technology name fades in above it. Tab through the page
   from the top: after "Download resume" focus moves through React, Next.js,
   TypeScript, Node.js and MongoDB, each showing the label, the lift and the
   accent focus ring (blue in light mode, brighter blue in dark mode). Tab
   past MongoDB and the badges return to rest.
4. **Phones (below 768px, e.g. 375 and 320px):** the portrait is centered
   below the two buttons, and the five icons appear in one static row below
   the photo with their names underneath. Hovering or focusing them does not
   move them and there is no load animation.
5. **Reduced motion:** enable "Emulate CSS prefers-reduced-motion: reduce" in
   DevTools (or the OS setting) and reload at 768px or wider. Icons appear
   directly at their final positions with no entrance animation and no hover
   lift; hovering or focusing still reveals the technology name (and the
   focus ring on keyboard focus).
6. **Light/dark:** toggle the system theme (or emulate
   `prefers-color-scheme`). Icons are white-on-dark circles in light mode and
   black-on-light circles in dark mode; tooltips invert to match. The photo
   keeps its 3:4 proportions and 24px rounded corners at every breakpoint.
7. **No regressions:** confirm the hero heading, lead text and both buttons
   are unchanged, the rest of the page looks and behaves as before, and there
   is no contact form.
8. **Image preload:** in DevTools Network on a fresh load, confirm one
   portrait request is made and matches the `<link rel="preload" as="image">`
   in the page head; in the Elements panel the `<img>` should have
   `alt="Harsh Jora"`, `width="1087"` and `height="1447"`.

---

## 5. Notes

- **No commit was made.** Current `git status --short`:

  ```text
   M app/globals.css
   M components/hero/Hero.tsx
   M content/profile.ts
   M package-lock.json
   M package.json
  ?? components/hero/HeroPortrait.tsx
  ?? public/harsh_portrait.png
  ?? PHOTO_OUTPUT.md
  ```

- **No client JavaScript added:** the portrait and badges are a server
  component; all interaction and animation is CSS only.
- **Only the hero was changed.** Projects, About, Contact, header, footer,
  metadata, resume link and other content are untouched.
- **Cleanup:** the production test server on `127.0.0.1:3123` was stopped and
  no headless test Chrome processes started for this task remain running.
