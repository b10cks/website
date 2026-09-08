# b10cks website — structural redesign brief

Status: **awaiting green light**. Supersedes prior discussion.

## Premise

Borrow the *structural* language of miter.com (frame, hairline cells, half-bleed media),
sharpened with payloadcms.com (permanent rail grid, `+` registration marks, GitHub counter)
and commandcode.ai (numbered mono feature rows). Take **nothing** visual from expo.dev
except the "What's new?" pill.

This is a **structural** change, not a restyle. The b10cks visual language stays as it is:

- **Colours and accents untouched.** No new tokens. The `--accent-1..5` ramp keeps working
  exactly as today (`--accent` set inline per Section, `text-accent` / `bg-accent/20`
  inheriting down).
- **Mono stays load-bearing.** `.eyebrow` and the
  `font-mono text-xs tracking-wider uppercase` idiom remain the label voice — and every new
  piece of structural furniture uses it too.
- **Dark throughout.** No light/inverted sections. Contrast comes from `bg-card` / black /
  pattern density.
- **No isometric illustration, no alternative logo mark.** Existing icon language throughout.
- `OverdrawnBorder`, `fx-group`/`fx-item`, `ease-butter` remain the motion and detail signature.

## Decisions locked

| Question | Decision |
|---|---|
| Frame scope | **Global, opt-out.** Rails drawn once at `Page` level, unbroken; `Section` chooses state. |
| Rail detail | **Registration marks.** `+` crosshairs (Payload) at rail intersections on section boundaries; square corner marks at the outer frame corners. |
| Section inversion | **No.** Dark throughout. |
| Media fills | **`bg-card` / black only.** No saturated colour panels. |
| Hero | **Miter split** — copy left, media flush to the right rail at full row height. |
| Isometric art | **Out of scope.** |
| Insights source | **New blog content type in b10cks.** |
| Extra borrows | Numbered mono feature rows; "What's new?" pill wired to the changelog. |
| Dropped | Light/dark inversion, typewriter mono headers, terminal-window mock, animated cell-grid hero. |

---

## 1. Foundation

### `app/assets/css/main.css`

| Addition | Detail |
|---|---|
| `.content-frame` | Vertical rails on the `content` column edges of `content-grid`, drawn at `Page` level so they are unbroken across sections. Variants `.rail-solid`, `.rail-dashed`, `.rail-none`. |
| `.reg-mark` | `+` crosshair, `--border-strong`, centred on rail intersections at section boundaries. `.reg-mark-corner` = square, outer frame corners only. |
| `.gutter-hatch` | Fills the `full-width ↔ content` zones with `bg-stripes`. Opt-in per Section. |
| `@keyframes pattern-drift` | Background-position drift over the pattern size, ~8s linear, applied to `.bg-stripes` / `.bg-dots`. Gated behind `prefers-reduced-motion`. |
| Fixes | `bg-elevated` is used by the outline button but undefined; `.prose a:hover` references undefined `--theme-primary`; `B10cksContentOverImage` has a type but no component. |

Everything else in `main.css` is untouched — tokens, palettes, `.block-grid`, `.block-panel`,
`.eyebrow`, `.prose`, easings, radii, the `fx-*` motion layer.

### `Page.vue` / `Section.vue`

- `Page` renders the frame and the registration marks; existing `content-grid` +
  `space-y-24 xl:space-y-48` rhythm unchanged.
- `Section` gains `rails` (`solid` | `dashed` | `none`), `gutter` (`none` | `hatch`),
  `fill` (`none` | `card` | `black`).

---

## 2. Blocks — reinvented

| Block | Change |
|---|---|
| **Section** | `rails`, `gutter`, `fill`. Enables everything else. |
| **SideBySide** | Replace the `fullA` scale/translate hack with a true **half-bleed** mode: media column flush to the rail, full row height. Add a `rowFooter` slot — the bordered `CUSTOMER STORY … ↗` strip. |
| **ImageList → LogoWall** | From a wrapped `h-10` strip to a `block-grid` of bordered cells; configurable `cols`; each logo optionally **linked** with a corner `↗`. First cell may hold a mono label instead of a logo (CommandCode). Covers the "trust logos with link" ask. |
| **Accordion (FAQ)** | Sticky left header column, hatched vertical divider column, up/down arrow buttons per row. Existing schema.org wiring kept. |
| **Quote** | Add a mono chip row (`COMPANY PROFILE` / `WORKING IN`) and a full-width bordered footer link row (`Read story`). |
| **BentoGrid** | Structurally already correct. Add per-cell `link` + corner `↗`, and an icon-cell variant (icon, title, body, `↳` link) so it renders a 1-big + 2-stacked layout directly. |
| **AppHeader / MegaMenu** | See §4. |

`FeatureLinksGroup` stays as-is (it is a link list); the card version is `IconCards`.

## 3. Blocks — new

| Block | Purpose | Fields |
|---|---|---|
| **`Divider`** | Full-bleed hatch/dot band crossing the rails between sections | `pattern`, `height` |
| **`IconCards`** | 4-across shared-hairline icon card row | `header`, `cols`, `items[]{ icon, label, content, link }` |
| **`ProductShowcase`** | Sticky tab switcher + N panels. Each panel: eyebrow, head, body, `↳` link, a **numbered mono row list** (`01…07`, active row drives the media beside it), and a bordered row-footer | `tabs[]{ label, icon, accent }`; panel: `eyebrow, header, bodytext, link, rows[]{ index, label, media }, rowFooter{ eyebrow, label, link }` |
| **`CaseStudyTeaser`** | 2-col: text cell (logo, category, headline, `↳ Read more`, profile/region chip rows) + media cell on hatch; optional `Next story` pager row | `logo, category, header, link, profile[], regions[], media, pager` |
| **`IntegrationsPanel`** | Full-width panel: centred eyebrow/head/intro/CTA, staggered auto-scrolling logo marquee, segmented category tabs | `eyebrow, header, intro, action, logos[]{ image, link }, categories[]` |
| **`InsightsCarousel`** | Sticky left label + `↳ View all`; right = horizontal-scroll cards bleeding past the right rail | `header, link, source, items[]` |
| **`CtaBand`** | Pre-footer band, pattern background, centred head/intro/actions | `header, intro, actions[]` |
| **`CommandSnippet`** | Mono bordered one-liner with click-to-copy and a copied state; `$` prefix; usable standalone or inside a hero action row | `command, label, prefix` |
| **`WhatsNewPill`** | Pill above a hero headline: mono `WHAT'S NEW` chip + latest changelog entry title + `→`. Sourced from `useChangelogEntries`, hidden when empty | `label, source, fallbackLink` |

## 4. Header

- **GitHub counter** — icon + formatted star count (`4.2k`), Payload-style plain, no button
  chrome, sitting left of the auth actions. Data from a cached Nitro route
  `server/api/github/stars.get.ts` (1h `cachedEventHandler`, static fallback on failure) so
  nothing hits `api.github.com` from the client and **the CSP is unchanged**. Repo configured
  via runtime config.
- **Mega menu** — a wide 4-column variant of the existing `MegaMenu` / `Menu` / `Menuitem`
  (which already render icon + label + description rows).
- **Scrolled state** — compact height, hairline bottom rule aligned to the frame.

## 5. Hero

Miter split, sitting in the frame:

```
┌─┐                                          ┌─┐
 ¦  [WHAT'S NEW ·  <latest changelog>  →]     ¦   ░░░░░░░░░░░░
 ¦                                            ¦   ░  media   ░
 ¦  THE HEADLESS CMS                          ¦   ░  flush   ░
 ¦  Build with b10cks.                        ¦   ░  to rail ░
 ¦  <intro copy>                              ¦   ░  full    ░
 ¦                                            ¦   ░  height  ░
 ¦  [ Start free ]  [ $ curl -fsSL https://get.b10cks.com | sh  ⧉ ]
┌─┐                                          ┌─┐
```

- Copy in the left columns, media flush to the right rail at full row height, on `bg-card`.
- Action row: primary `Start free` button + `CommandSnippet` carrying
  `curl -fsSL https://get.b10cks.com | sh`. On mobile the snippet wraps below and scrolls
  horizontally rather than truncating.
- `WhatsNewPill` above the headline.

## 6. Blog / Insights

New b10cks content type mirroring the changelog setup: entries + categories, list endpoint,
detail page, routing, sitemap + `llms.txt` entries, i18n. Feeds `InsightsCarousel`.

**This is the largest single item and the only one that is not layout work.** If the layout
should land first, `InsightsCarousel` can run on manual items and the blog type follows.

## 7. CMS work — space `01k119agamfvn54vb7tnjn87zr`

New block types: `Divider`, `IconCards`, `ProductShowcase` (+ `ProductPanel`, `ProductRow`),
`CaseStudyTeaser`, `IntegrationsPanel`, `InsightsCarousel`, `CtaBand`, `CommandSnippet`,
`WhatsNewPill`, `LogoWallItem`.

Field additions: `Section.rails/gutter/fill`, `SideBySide.halfBleed/rowFooter`,
`BentoGridItem.link/variant`, `Quote.chips/footerLink`, `Accordion.layout`,
`ImageList → LogoWall` migration.

All strings as b10cks translations — nothing hardcoded. Then `b10cks generate-types`.

## 8. Sequence

1. Foundation — rails, registration marks, gutters, `Divider`, pattern drift, token fixes.
2. Hero (`CommandSnippet`, `WhatsNewPill`) + `LogoWall` + `SideBySide` half-bleed — proves the
   frame on real content.
3. Header — GitHub counter, wide mega menu, scrolled state.
4. `ProductShowcase` (largest layout piece).
5. `CaseStudyTeaser`, `BentoGrid` upgrade, `IconCards`, `IntegrationsPanel`.
6. `CtaBand`, FAQ + `Quote` polish.
7. Blog content type + `InsightsCarousel`.

## 9. Risks

- The global frame changes **every existing page** the moment it lands. Intended, but it is the
  one irreversible-feeling step — worth reviewing on the homepage before continuing.
- `ProductShowcase` is the most complex component in the set (sticky switcher, scroll-linked
  panel state, numbered rows driving media). Budget accordingly.
- Registration marks must not tear the `fx-item` translate animation — cells inside
  hairline grids already have to use `fx-fade`; the same constraint applies to framed sections.
