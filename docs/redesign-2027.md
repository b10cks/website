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

## Atomic structure

- `app/components/atoms`: `UiButton`, `UiArrowLink`, `UiBadge`, `UiTitle`, `Markdown`, `BrandMark`, category tags
- `app/components/molecules`: `SectionIntro`, `ActionRow`, `CommandCopy`, `CodeWindow`, `FeatureCell`,
  `BrowserFrame`, `CountUp`, `GithubStars`, `LocaleSwitch`, `UpdatesPill`
- `app/components/organisms`: `SiteHeader` (mega menus, mobile sheet), `SiteFooter`
- `app/components/layout`: `PageSection` (rails, seams, padding)
- `app/components/visuals`: `IsoBlocks` (isometric box engine), `VisualStage` and the product vignettes
  `VisualEditor`, `VisualModel`, `VisualCanvas`, `VisualLocales`, `VisualVersions`, `VisualApi`,
  `VisualMedia`, `VisualAi`, `VisualAutomations`. Their strings are `visual.*` translation keys.
- `app/b10cks`: one thin component per CMS block, composing the above

Components register without path prefix (`components.dirs` in nuxt.config).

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
| `ctaPanel`        | closing call to action, ends every marketing page                                     |
| `comparisonTable` | b10cks against one competitor, `rows` is a table field (`cells.feature/b10cks/other`) |
| `richText`        | markdown, narrow or wide (legal pages, articles, changelog entries)                   |
| `quoteBlock`      | real quotes only                                                                      |
| `updatesFeed`     | latest changelog entries                                                              |
| `imageFrame`      | screenshot in a browser frame                                                         |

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
