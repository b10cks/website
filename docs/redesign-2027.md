# b10cks website 2027 redesign

Branch `t3/dark-b10cks-site-reinvention`. Replaces `docs/redesign-brief.md` and `docs/design/blueprint.md`.

## Direction

A dark take on laravel.com: one framed column with hairline rails, very calm surfaces, large confident
type, product vignettes drawn in code instead of stock screenshots. Mature and quiet; motion only where
it explains something.

- Dark only. No theme switch, no light palette.
- English and German only (`en`, `de`). Other locales redirect to `/en`.
- Bad VF for everything. Monospace only for real code and commands. No mono labels, no numbered
  section labels, no italic accent words, no pill buttons.
- One brand accent (b10cks blue). Four feature hues exist for illustrations only.

## Tokens (app/assets/css/main.css)

| Token                                                   | Use                                          |
| ------------------------------------------------------- | -------------------------------------------- |
| `--color-canvas`                                        | page background, near black with a cool tint |
| `--color-raised` / `--color-raised-2`                   | panels, cards, vignettes                     |
| `--color-line` / `--color-line-strong`                  | hairlines (8% / 14% white)                   |
| `--color-ink` / `--color-ink-soft` / `--color-ink-mute` | heading, body, meta text                     |
| `--color-brand`                                         | b10cks blue, links, focus, primary buttons   |
| `--color-hue-{green,amber,violet,rose}`                 | illustration accents                         |

Text contrast: any text under 15px meets WCAG AA (4.5:1) with margin. `ink-mute` is 5.9:1 on
`raised` and 5.5:1 on `raised-2`, so it is the floor for small text. `ink-faint` (2.3:1) is for
hairline-like decoration, dividers and icons that sit next to a label, never for text.

Eyebrows: the blue `.kicker` line shows only above a page heading (`h1`), where it says where the
reader is, or in place of a missing section title. `SectionIntro` applies this, so the CMS
`eyebrow` field can stay filled. It has no leading rule.

Horizontal scrollers (command lines, terminal fragments, code windows, their tab rows, markdown
tables) get
`.scroll-cue`: the edge where more content waits fades out, driven by a scroll timeline with no
script. Markdown tables are wrapped in `.table-scroll`; links in prose break anywhere.

## Visuals

Product vignettes read as real UI, not as texture:

- Base text 12px, 13px from a 32rem stage; nothing renders below 11px. Key content uses `ink` or
  `ink-soft`, labels `ink-mute`.
- `VisualStage` is a size container with a fixed aspect per width band: square below 28rem, 4:3
  below 32rem, 16:11 above. Each view lays itself out for its band with container queries
  (`@md`, `@lg`) and drops or restacks secondary parts on narrow stages instead of scaling down.
  The aspect is pure CSS, so there is no layout shift, and the container's inline-size
  containment keeps a view from widening its grid column.
- Link cards show a vignette only when the card has an icon (a product card). Text cards such as
  articles stay text. In cards the iso blocks fit the same box as every other view.

## Atomic structure

Brad Frost's tiers, plus one for illustrations. A component lives in the lowest tier it fits.

- `app/components/atoms`: indivisible pieces. `UiButton`, `UiArrowLink`, `UiBadge`, `UiTitle`,
  `BrandMark` (the mark only, never a wordmark), `Markdown`, `CategoryTag`, `CountUp`, `CardLink`
  (the stretched link that makes a whole card clickable).
- `app/components/molecules`: small groups of atoms with one job. `SectionIntro`, `ActionRow`,
  `CheckList`, `CommandCopy`, `CodeWindow`, `FeatureCell`, `BrowserFrame`, `DefinitionRow`,
  `CategoryFilter`, `EntryPager`, the cards `LinkCard`, `PostCard`, `UpdateCard`, `PlanCard`,
  `CustomerPanel`, and the header parts `MenuLink`, `GithubStars`, `LocaleSwitch`, `UpdatesPill`.
- `app/components/organisms`: distinct page sections. `SiteHeader` (bar and mega menus),
  `MobileMenu` (the sheet below `lg`), `SiteFooter`, `ArticleHeader`
  (opens blog posts and changelog entries), and in `organisms/sections` one organism per section
  block, named `Section` plus the block name without a trailing "Section" or "Block":
  `SectionHero`, `SectionFeatureTabs`, `SectionSplit`, `SectionFaq`, `SectionQuote`,
  `SectionImprint` (`credits`), `SectionPostList` (`blogOverview`), `SectionChangelogList`
  (`changelogOverview`) and so on.
- `app/components/layout` and `app/layouts`: templates. `PageSection` (rails, seams, padding) and
  the default layout.
- `app/components/visuals`: illustrations, a tier of their own. The product vignettes are
  decorative drawings with no CMS data and no behaviour beyond CSS, so they fit neither molecules
  nor organisms. `VisualStage` picks one for a CMS `visual` value and loads only that one, never
  hydrated. `IsoBlocks` is the isometric box engine. Their strings are `visual.*` translation keys.
- `app/b10cks`: the pages tier, one thin adapter per CMS block. An adapter fetches what its
  section needs, passes the block to its organism and picks the hydration strategy. It holds no
  markup of its own. Root content types (`page`, `blogEntry`, `changelogEntry`) compose
  organisms into a page.

Organisms take the generated block type as their `block` prop. The CMS schema is the contract for
section content, so a second prop interface per section would only restate it. Data from other
sources (changelog entries, plans, categories) comes in as separate props.

Hydration: adapters render their organism with `Lazy` and `hydrate-on-visible`, or
`hydrate-never` when the section has no controls and no internal links of its own (`steps`,
`logoStrip`, `faqSection`, `comparisonTable`, `richText`, `imageFrame`, `pricingPlans`,
`credits`, `statsBand`). Links inside never-hydrated sections still work as plain page loads. `v-reveal`,
`v-count-up` and the `.spotlight` pointer light work on server-rendered markup, so they need no
hydration. `v-count-up` keeps the final figure as the only text in the HTML and counts up only
figures that start below the fold.
`SiteFooter` hydrates on visibility, `MobileMenu` mounts on first open, and the product vignettes
in `VisualStage` never hydrate. The hero skips the scroll reveal because its heading is the LCP
element. Lazy chunks get no prefetch hints (`build:manifest` hook in nuxt.config).

Components register without path prefix (`components.dirs` in nuxt.config), so names must be
unique across all folders, including `app/b10cks`.

## Performance

Target: Lighthouse mobile 95+ with LCP under 2 s and CLS 0 on home, pricing and product pages.
Measured on a production build behind a brotli proxy with `?b10cks_vid=draft`, December 2026:
mobile 100 on all three (LCP 1.5 to 1.7 s), up from 88 to 91 (LCP 2.9 to 3.2 s).

Rendering model: every page is complete server HTML that paints without JavaScript. The client
app starts after the first contentful paint and then hydrates only what needs behaviour.

- The app loads after the first paint. `plugins/defer-entry.server.ts` swaps the entry
  `<script type="module">` for a small inline loader that waits for the `first-contentful-paint`
  entry (3 s fallback for background tabs). Before the first paint the browser only fetches the
  document, CSS and the font. Lighthouse counts every module script that finishes before the
  paint as render-blocking, so this took home from 93 to 100. The cost: controls become
  interactive one script download after the first paint.
- No script preload or prefetch hints (`build:manifest` hook). Chunks load when they are imported.
  Dropping the hints for lazy chunks took home from 88 to 93.
- Hydration per section as described above: `hydrate-on-visible` or `hydrate-never`. Never-hydrated
  sections still need their data in the payload, because the adapter renders on the client.
- Third-party scripts load after `onNuxtReady` (`plugins/umami.client.ts`), never from the head.

Rules:

- The first screen must look finished without JavaScript: no content that only appears after
  hydration, no client-only placeholders above the fold, no `reveal` on the hero.
- Don't add `<script>` tags, module preloads or third-party scripts to the head. Load them from a
  client plugin after `onNuxtReady`.
- Interactive controls work after hydration, which starts after the first paint. Links stay plain
  `<a>` elements, so they work before that.
- Reserve space for anything that loads late (images with width and height, fixed-size slots) so
  CLS stays 0.

## CMS block model (space `01k119agamfvn54vb7tnjn87zr`)

Page `body` accepts blocks tagged `Section` plus `credits` (imprint) and `changelogOverview`.

| Section block     | Use                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------- |
| `hero`            | `size`: `home` (iso blocks), `page` (with a `visual`), `compact` (text only)          |
| `logoStrip`       | customer or framework logos, grid or marquee                                          |
| `featureTabs`     | tabbed product tour, one visual per tab                                               |
| `capabilityGrid`  | icon grid of `featureItem`s, 2 to 4 columns                                           |
| `splitSection`    | text beside code, a visual or an image                                                |
| `codeShowcase`    | intro beside a tabbed `CodeWindow`                                                    |
| `statsBand`       | 3 or 4 big numbers, no invented metrics                                               |
| `steps`           | numbered how-to with optional commands                                                |
| `cardGrid`        | linked `linkCard`s                                                                    |
| `pricingPlans`    | plans loaded live from the plans API, never hardcoded                                 |
| `faqSection`      | accordion with FAQ schema                                                             |
| `ctaPanel`        | closing call to action, ends every marketing page; text only unless `visual` is set   |
| `comparisonTable` | b10cks against one competitor, `rows` is a table field (`cells.feature/b10cks/other`) |
| `richText`        | markdown, narrow or wide (legal pages, articles, changelog entries)                   |
| `quoteBlock`      | real quotes only                                                                      |
| `updatesFeed`     | latest changelog entries                                                              |
| `imageFrame`      | screenshot in a browser frame                                                         |
| `bentoSection`    | grid of `bentoCard`s, 2 or 3 `columns`, each card `single`, `wide` or `full`          |
| `featureMatrix`   | searchable, grouped plan comparison, `rows` is a table field (see below)              |
| `complianceBand`  | heading, lead, up to 4 `featureItem` capabilities, actions and a `badgeItem` row      |

`hero` has a `steps` field of `heroStep`s (`label`, `target` anchor id). They render as a step rail
under the actions that highlights the section in view. The new sections carry an `anchor` field that
sets their `id`, so steps can point at them.

`bentoCard` holds a `claim`, `text`, optional `link` and one block tagged `Fragment` in `fragment`.
Fragments are small product mockups built from honest content:

| Fragment               | Content                                                                 |
| ---------------------- | ----------------------------------------------------------------------- |
| `fragmentTerminal`     | `prompt`, `command`, `output` (lines starting with ✓ turn green)        |
| `fragmentLogTail`      | `lines` table: `time`, `level` (info/notice/warning/error), message     |
| `fragmentChecklist`    | `rows` table: `label`, `status`, `state` (on/off)                       |
| `fragmentMeters`       | `rows` table: `label`, `value`, `max`, `unit`; `style` bars/gauges      |
| `fragmentPrComment`    | `author`, `heading`, `body`, `commit`, `links` (one per line), `thread` |
| `fragmentLocalePicker` | `rows` table: `group`, `label`, `code`, `state` (selected)              |
| `fragmentSchema`       | `slug`, `kind`, `fields` table: `key`, `type`, `flags`                  |
| `fragmentVisual`       | one of the shared `visual` values                                       |

Fragment components live in `app/components/molecules/fragments` and never hydrate. Their motion is
CSS keyed off `v-reveal`, so it also respects reduced motion without JavaScript.

`featureMatrix.rows` columns are `group`, `feature` and `c1` to `c6`. A blank `group` continues the
previous group. Cells take `included`, `not included`, `add-on` (English or German keywords) or free
text. With `source: plans` the columns come from the plans API (names, prices, CTAs) and each plan
reads the column whose header label matches its name. The API lists features as free text per plan,
so the per-feature values stay in the CMS. With `source: custom` the header labels are the columns;
a column whose header is empty or still the CMS default "Column N" and whose cells are empty is
hidden. Only a meaningful column is highlighted: the recommended plan with `plans`, the column
headed b10cks with `custom`. `searchLabel` overrides the search placeholder for matrices that do
not compare features.

Shared values: `visual` is one of `blocks`, `editor`, `model`, `canvas`, `locales`, `versions`, `api`,
`media`, `ai`, `automations`, `none`. Icons are Lucide names without prefix, or `b10cks:logo-*` from
`app/assets/icons` (mirrored from the CMS icon registry).

Type generator quirk: it emits its own `B10cksRichText` document type, which merges with the
`richText` block interface. `RichText.vue` declares the block shape locally for that reason.

## Content tree

URLs stay where they are (SEO). Every page except `/legal/imprint` gets new content in `en` and `de`,
written as drafts. Unpublished stubs (`/product/resources`, `/product/roadmap`, `/solution/websites`,
`/solution/e-commerce`, `/solution/multi-brand-experiences`, `/solution/mobile-applications`,
`/solution/seo`) are deleted at go-live.

## Go-live checklist (needs Mike)

1. Review drafts on the dev server with `?b10cks_vid=draft`.
2. Publish en + de for every page and changelog entry.
3. Delete the fr/it/es/nl/pl/pt language versions and the unpublished stubs.
4. Delete the old block types that no published content uses any more.
5. Deploy the branch.

UI strings live in the `translations` data source (`01k15y80qpryp9j1qnrk4mrhxt`), with German in the
`de` dimension. Data source entries are live immediately, they have no draft state.

## Status

- Code: all blocks, atoms, molecules, organisms and visuals are built.
- Content: home is drafted in en and de. Every other page is being drafted (en and de) as described in
  the final report of the thread.
- Not published, nothing deleted. The live site still shows the old content.
