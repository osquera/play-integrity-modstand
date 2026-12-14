# Google Play Integrity-modstand

A campaign site arguing that critical digital infrastructure (banking, payments, digital ID, transport) must not
require Google Play Integrity, which locks out secure phones running free operating systems such as LineageOS
and GrapheneOS.

Danish (default) and English. Built with [Astro](https://astro.build), hosted on Cloudflare Pages. No JavaScript,
no cookies, no third-party requests.

## Development

Uses [Task](https://taskfile.dev) as a command runner. Run `task` to list everything.

```sh
task dev                  # dev server on http://localhost:4321 (installs deps if needed)
task build                # build into dist/
task preview              # build, then serve dist/ like production
task verify               # build, then check: no JS, no inline styles, no third-party assets
task apps                 # list app entries with status and test date
task new-app -- <name>    # create src/content/apps/<name>.yaml from the template
task clean                # remove dist/ and .astro/
```

Without Task, the npm scripts work too: `npm install`, `npm run dev`, `npm run build`.

Requires Node 22.23.4 or newer (see `.nvmrc`).

## Adding or updating an app

1. Run `task new-app -- <app-name>` (or copy `src/content/apps/_template.yaml` by hand).
2. Fill in your own test result, including setup and evidence. See [TESTING.md](TESTING.md) for the `adb` commands. Only add what you have tested or can link a source for.
3. Run `task build`. The build fails if an entry doesn't match the schema in `src/content.config.ts`.
4. Open a pull request.

Not comfortable with Git? [Open an app report](https://github.com/osquera/play-integrity-modstand/issues/new?template=app-report.yml) instead.

## Structure

| Path | Purpose |
| --- | --- |
| `src/content/apps/*.yaml` | One file per app (schema in `src/content.config.ts`) |
| `src/content/pages/{da,en}/*.md` | Page texts; `key` in frontmatter links translations |
| `src/i18n/ui.ts` | UI strings, localized URL slugs per page key |
| `src/components/Home.astro` | Front page copy (both languages) |
| `src/components/AppTable.astro` | App list with CSS-only filtering |
| `public/_headers` | Cloudflare Pages security headers (strict CSP) |

## Deploying to Cloudflare Pages

Connect the GitHub repo in the Cloudflare dashboard (Workers & Pages → Create → Pages → Connect to Git):

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=24`

When a custom domain is chosen, update `site` in `astro.config.mjs` and the URLs in the letter templates
(`src/content/pages/*/take-action.md`).

## License

[CC0 1.0](LICENSE): public domain. App names and trademarks belong to their respective owners.
