# CLAUDE.md

The marketing website for b10cks based on nuxt 4. Key integrations: b10cks headless CMS, i18n (de/en), AWS SAM for deployment.

Only use `bun` as the package manager/runtime — never npm or yarn.

# Architecture

## Directory layout

- `app/` — Nuxt 4 app directory (pages, components, composables, layouts, b10cks components, utils)
- `server/api/` — Nitro API route handlers (file-based routing, HTTP method suffixes)
- `server/utils/` — shared server-side utilities (SDK wrappers, email, sharepoint, validation)
- `i18n/locales/` — translation wrappers to fetch b10cks translation data (`de.ts`, `en.ts`)
- `modules/` — local Nuxt module (`email-renderer`)
- `public/` — static assets
- `views/` — email templates (Vue Email)
- `template.yaml` / `samconfig.toml` — AWS SAM deployment (CloudFront + Lambda + S3)

## CMS: b10cks

`@b10cks/nuxt` drives all content. B10cks components live in `app/b10cks/` — each maps to a CMS block type (e.g. `Event.vue`, `Hero.vue`, `Gallery.vue`). The catch-all page `app/pages/[...slug].vue` renders content from B10cks via the module.

**Never hardcode translation strings.** Create them in b10cks using the b10cks mcp to manage translation strings

when structural changes are required for b10cks components reflect these via the b10cks MCP in the space `01k119agamfvn54vb7tnjn87zr`. After making changes, regenerate the types with:

```
bunx b10cks generate types 01k119agamfvn54vb7tnjn87zr -o ./app/b10cks/types
```

Note: `-o` resolves relative to the Nuxt `app/` rootDir, so verify the output landed in `app/b10cks/types/generated.d.ts` and not a stray `app/app/…` path.

```

## Image handling

Three custom `@nuxt/image` providers (`app/utils/providers/`):

- `ilum` — primary CDN (env: `NUXT_ILUM_BASE_URL`)

Always:
- Add proper loading indicators (e.g. `loading="lazy"`) accoring position
- Use NuxtImg or B10cksImg with correct aspect ratios and responsive sizing: `sizes="xs:100vw sm:50vw lg:47vw xl:30vw"`

## i18n

Default locale `en`, prefix strategy. The `useIntlDateFormat` composable handles locale-aware date formatting.

## CSP

New domains need to be whitelisted in the Content Security Policy. Add the domain to the `contentSecurityPolicy` config in `server/plugins/csp-nonce.ts`.

## Hosting

AWS SAM: CloudFront CDN → Lambda (Nitro server) + S3 (static assets). Manage via AWS CLI with profile `schlafteq`. Changes must be reflected in `template.yaml`.

# Project specifics

- Always run `oxfmt` for changes
- When introducing query parameters, make them reactive and whitelist them in cloudfront caching policy
- Dev server: `https://localhost:3001` (HTTPS required — SSL certs symlinked from nginx)
- Focus on a11y friendliness and follow UX and SEO best practices
- `NUXT_PUBLIC_APP_ENV`: `production` (default) or `staging` — staging suppresses indexing and caching
```
