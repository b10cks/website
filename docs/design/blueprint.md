# Blueprint design system

The homepage concept lives in `public/homepage-blueprint.html`. It stays self-contained: the Bad variable font and three product images are embedded, with no framework or remote asset dependency.

## Visual rules

- Keep the existing Bad sans-serif and system monospace stacks. Headings and body copy use Bad; annotations and controls that describe structure use monospace.
- Preserve the site's original OKLCH colors. An accent identifies a feature; text uses the neutral ink tokens.
- Draw rails once. A section supplies its top rule and registration crosses. A hatch band supplies its top rule; the next section supplies its bottom rule.
- Use continuous page rails, corner brackets around product panels, and dimension marks around measured spans. Avoid adding unrelated border decorations.
- Keep hatching still. Hover and focus can assemble the block diagram or brighten a frame. Reduced motion disables transitions.

## CSS layers

The order is `reset → tokens → atoms → molecules → organisms → layout → utilities`. Extend the appropriate layer instead of appending page-specific overrides. Responsive composition belongs in `layout`.

| Level     | Primitives and compositions                                                                      | Responsibility                                    |
| --------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------- |
| Tokens    | Colors, space scale, typography, line weights, motion                                            | One source for shared visual decisions            |
| Atoms     | `.button`, `.icon`, `.badge`, `.eyebrow`, `.frame`, `.section`, `.panel`, `.dimension`, `.hatch` | Small, reusable visual contracts                  |
| Molecules | `.feature-card`, `.diagram`, `.node`, `.port`, `.wire`, `.section-head`, `.annotation`           | Assemble atoms into a useful unit                 |
| Organisms | `.header`, `.product`, `.capabilities`, `.developer`, `.pricing`, `.closing`, `.viewer`          | Content structure and local behavior              |
| Layout    | `.page`, responsive grids and spacing                                                            | Position organisms without changing their meaning |

`data-tone="green|amber|purple|rose"` sets the inherited `--accent`; blue is the default. A feature card owns its tone. Its icon, diagram, and interaction use that same value.

Buttons share `.button`; `.primary` changes emphasis and `data-size="small"` changes size. Use links for navigation and buttons for actions.

Diagrams use `data-kind` for arrangements that actually differ. Nodes, ports, and wires remain shared. Diagram content is decorative because the feature heading and description explain the capability. The `assembly` SVG symbol derives from the existing b10cks logomark and is reused in the hero and closing.

## Behavior seams

| Module       | Interface                           | Owns                                                                                            |
| ------------ | ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| Navigation   | `initNavigation(header)`            | Disclosure state, link dismissal, Escape, focus return                                          |
| Tabs         | `initTabs(showcase)`                | Active panel, roving tab index, arrow keys, Home and End                                        |
| Image viewer | `initImageViewer(showcase, dialog)` | Selected image, actual-size zoom, native modal, close action, backdrop dismissal, trigger focus |

Each root limits which controls its module owns. Tab panels are connected through `aria-controls`; image buttons use `data-action="expand"`. The viewer reads the existing image source and alt text, so asset data and descriptions stay in one place.

## Moving into Vue

Extract the organisms first: `SiteHeader`, `ProductShowcase`, `FeatureGrid`, `DeveloperSection`, `PricingSection`, and `ClosingSection`. `ProductShowcase` should own its tabs and viewer so a caller supplies product views, not focus-management instructions. Extract atoms only where they are shared, such as `BlueprintSection`, `BlueprintPanel`, `ActionLink`, and `FeatureCard`.

Keep these tokens and CSS contracts intact. Do not create Vue wrappers for every span or decorative line. The page's inline English copy is prototype content; a production Nuxt integration should use the existing CMS and translation workflow.
