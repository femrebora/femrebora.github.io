# Maintaining the site

Notes for adding content, publishing, and keeping dependencies in order. The [README](../README.md) covers what the site is and how to run it; the [design note](DESIGN.md) covers the visual system; [architecture](ARCHITECTURE.md) covers rendering, the CSS map, and motion.

## Add an article

Your authoring folder is `src/content/mywritings/`. Copy `article-template.md` there to a descriptive filename such as `2026-10-08-analysis-notes.md`. The filename becomes `/blog/2026-10-08-analysis-notes/`. The folder's [README](../src/content/mywritings/README.md) gives the weekly writing and publishing steps; that guide is excluded from the article collection.

1. Replace the title, description, publication date, category, tags, and entire body. Set `language:` to `en` or `tr` (it sets the document language).
2. Leave `draft: true` while writing. Drafts are excluded in development **and** production, including detail pages, homepage lists, the writing index, RSS, sitemap, and previous/next links. A draft committed to this public repository remains readable in the source even though the generated site omits it.
3. Preview article typography safely by running the isolated integration test, or intentionally publish the article locally with `draft: false` before building. Restore draft status before sharing the build if the article is not ready.
4. Set `draft: false` only for approved content. Future publication dates are excluded until a new build after that date; GitHub Pages does not run a scheduler.
5. Run `npm run verify`.

The schema supports `updatedDate`, `featured`, `heroImage: { src, alt }`, `canonicalURL`, and `references: [{ title, url }]`. Categories and tags are free-form. `featured: true` selects the homepage lead; the newest featured article wins when several are featured, and the newest eligible article is used when none is featured. Tags create counted topic links and static topic archive pages automatically, plus related-writing matches. No homepage list needs manual editing. The writing index shows a category or topic control only when published articles offer more than one choice. Use `.mdx` when an article needs Astro-compatible component composition (trusted repository authors only: MDX executes build-time code).

The homepage calls `selectHomepageWriting`: one featured article, or the newest if none is featured, plus at most three other posts. The featured article is not repeated in that short list. `/blog/` keeps the full archive. Writing and published topics are the only homepage content blocks; research remains accessible through the masthead. With no published posts it shows one short, honest empty note; do not invent articles or claim articles are in preparation. The RSS feed remains available at `/rss.xml` and through HTML feed discovery, without visible navigation links. The complete archive adds local search across titles, descriptions, and tags; selections combine with category/topic filters and can be shared through the URL. A single article gets search without unnecessary category/topic choices. A zero-article archive has no search controls or empty topics.

Longer articles (four or more second-/third-level headings) receive a table of contents, and section headings receive small link anchors (a progressive-enhancement script; the headings keep their ids without it). Each code block gets a keyboard-accessible copy control whose button sits outside `<code>`, so the copied text is exact. Reading time is an approximate prose word count at 220 words per minute.

**Punctuation:** public copy never uses em dashes, en dashes, or double-hyphen punctuation. Write ranges with "to" (`Sept 2024 to June 2026`) and use commas, colons, or parentheses instead of dashes. `npm run verify:site` fails on a finding in any generated page, feed, or structured data, and checks the shared title patterns (homepage `F. Emre Bora | Writing & Bioinformatics`, archive `Writing | F. Emre Bora`, article `{title} | F. Emre Bora`). Fix the source (`src/data/profile.ts`, content frontmatter, or component copy); do not loosen the checker.

Images in frontmatter use a public path and meaningful alt text. Optimize before adding to `public/` (prefer WebP/AVIF). Never publish confidential data in figures, frontmatter, references, or filenames.

### Preview and validate

```sh
nvm use
npm ci
npm run dev -- --host 127.0.0.1
# Open http://127.0.0.1:4321
npm run verify
npm run test:browser
```

The browser command runs isolated fixture builds before Playwright. Test articles stay outside `src/content` and production `dist`; screenshots and fixture output are ignored under `test-results/`. It covers zero, one, and multiple posts at 360, 768, and 1440px in both themes, including search, topics, code copying, tables, and reading without JavaScript. Do not upload `test-results/`. To serve the verified production output locally, run `npm run preview -- --host 127.0.0.1`.

### Article comments

Article pages include a Comments section using [Utterances](https://utteranc.es/), with one GitHub issue per article pathname in `femrebora/femrebora.github.io`. The widget loads only when a reader selects **Load comments**, follows the site's theme, and includes a GitHub discussion search link that also works without JavaScript. Readers need a GitHub account to post.

Before comments can accept posts, install the [Utterances GitHub app](https://github.com/apps/utterances) on **only this repository**, and confirm that the repository is public with Issues enabled. This account installation has not been performed as part of the source changes. No issue is created until a reader posts their first comment. Keep article filenames stable so discussions remain associated with their articles. Moderate comments through GitHub Issues.

The first article, `src/content/mywritings/what-should-i-learn-next.md`, is titled "Is bioinformatics still worth learning in the age of AI?" and was approved for publication on 2 December 2026. It brings together the author’s learning doubts, experience building Phegenix with a friend, and the perspective by Goh and colleagues.

### Social preview source

The editable card is `assets/social-card.svg`; keep its address at `femrebora.com`. Re-render `public/social-card.png` with the existing transitive `sharp` dependency (no new package needed):

```sh
node --input-type=module -e "import sharp from 'sharp'; await sharp('assets/social-card.svg').png().toFile('public/social-card.png');"
```

## Add research, credentials, and notes

Each addition is **one Markdown file** in its collection. Copy the collection's template, replace every field, set `draft: false`, run `npm run verify`.

- **Research:** copy `src/content/research/research-template.md` (or use the published thesis entry as a model). `kind`, `status`, `order` are required; `institution`, `period`, `role`, `question`, `contribution`, `methods`, `outputs`, `links`, `relatedWriting`, `image`, and `tags` are optional but supported — the research index and detail page render them when present. `relatedWriting` takes writing slugs and renders a "Related writing" list on the research page. Keep screen-derived candidates framed as unvalidated.
- **Credentials:** copy `src/content/credentials/credential-template.md`. `title`, `issuer`, and `date` are required and must be owner-supplied. Optional `category` (certificate/training/award/workshop/professional), `credentialId`, `credentialUrl`, `image: { src, alt }`, `description`, and body text. Until a published entry exists, omit the section on `/cv/` and `/about/`; `/credentials/` stays available with one neutral sentence and a link to the CV. Use only owner-supplied, sanitized previews. Do not write public copy about documents being approved, sanitized, or unverified.
- **Notes:** copy the draft in `src/content/notes/`. Original observations use `kind: thought`; sourced quotations require `kind: quotation`, `author`, `source: { title, url }`, and `locator` (page/section). Only published featured notes render ("From the reading desk" on `/research/`). The site launches without an invented personal observation.
- **Timeline:** each entry in `experience` and `education` in `src/data/profile.ts` needs `id`, `short` (the compact timeline name), `start` and `end` as `YYYY-MM` (omit `end` while ongoing), and `track`. Keep them consistent with the displayed `period`. About shows the time axis and a short entry for each period; put full descriptions on the CV.
- **CV and background:** edit `src/data/profile.ts`; `/cv/` is generated from it, so a single edit updates both the page and the printable HTML CV. The homepage omits employment and education panels. Education, employment, tools, languages, email, and LinkedIn are populated from the owner-supplied CV and subsequent owner updates. Keep the current role in `experience` accurate; its title and institution also drive the CV heading and Person structured data. The public copy at `public/cv/furkan-emre-bora-cv.pdf` has the telephone number and telephone links removed. Replace it with an appropriately sanitized copy when updating the CV; keep `profile.cv` in sync. Report any website/PDF discrepancy rather than changing the PDF silently.
- **Contact:** set `profile.github`, `profile.linkedin`, `profile.medium`, and `profile.email` to confirmed public values. `profile.cvPage`, `profile.rss`, and `profile.cv` hold the CV page, feed, and PDF paths. Empty values are never turned into fabricated links.

See [the content backlog](CONTENT-TODO.md) for missing owner-supplied material.

## CSS and components

New styles belong to the file that owns the selector (see the map in [architecture](ARCHITECTURE.md)); page-specific rules go in `components/<page>.css`, component-owned rules go scoped in the `.astro` file. Use tokens from `tokens.css` (motion timing, z-index, shadows, radii, widths) instead of magic values. There is no Tailwind; do not reintroduce utility-class styling casually. Keep selectors flat and specific by ownership, not by `!important` or nesting depth.

## GitHub Pages deployment

The site is configured for the **root** of `https://femrebora.com`, with no repository `base` path. Astro metadata, RSS, sitemap, robots, generated-output checks, and the visible social-card address use this origin. The repository remains `femrebora.github.io`. The existing root `CNAME` records `femrebora.com`; GitHub Actions publishing requires the custom domain in repository Pages settings and does not use that source CNAME to configure hosting.

1. In GitHub → repository Settings → Pages, the source must be **GitHub Actions**. With "Deploy from a branch", GitHub publishes the repository files instead of the built site.
2. Commit and push to `main`, including `package-lock.json` when dependencies change.
3. Check the workflow's build and deployment jobs, then the live URL.

`.github/workflows/deploy.yml` follows the official Astro GitHub Pages approach, running `npm run verify` before uploading. Pull requests build and verify only. Pushes to `main` and manual workflow runs on `main` can deploy through the `github-pages` environment; environment protection rules may require approval.

## Cloudflare with Wrangler

[wrangler.jsonc](../wrangler.jsonc) configures `femrebora-personal-site` as a static Cloudflare Worker. It uploads only the generated `dist/` directory and serves `404.html` with a 404 status for unknown routes. Astro remains a static site; no Cloudflare adapter or application server is needed. The configuration follows [Cloudflare's Astro static-site guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/).

Use Node.js 24 and install dependencies with `npm ci`, then authenticate once:

```sh
npx wrangler login
npx wrangler whoami
```

Approve the Cloudflare login in your browser. Wrangler keeps credentials in your local user configuration. Never add a token to `wrangler.jsonc` or commit one. If multiple accounts are listed, select the intended account with the `CLOUDFLARE_ACCOUNT_ID` environment variable before running remote commands.

```sh
npm run cloudflare:check
npm run cloudflare:dev
```

`cloudflare:check` runs the existing formatting, type, test, build, and generated-site checks, then a Wrangler deployment dry run without uploading. `cloudflare:dev` builds the site and serves it in Cloudflare's local runtime, normally at `http://localhost:8787`.

To publish the verified static build:

```sh
npm run cloudflare:deploy
```

This runs the site checks again and publishes to the account's `workers.dev` subdomain. Review that URL before connecting a custom domain. The Wrangler configuration has no custom-domain routes; switching `femrebora.com` from GitHub Pages is a separate hosting change. The existing GitHub Pages workflow continues to handle pushes to `main`.

Open the [Cloudflare dashboard](https://dash.cloudflare.com/) for domain DNS, SSL/TLS, caching, and other zone settings. Wrangler manages Worker deployments and configuration; general domain settings use the dashboard or the Cloudflare API.

## Manual domain and search actions

These are hosting/account tasks, separate from source changes. No Cloudflare, GitHub Pages, or Search Console settings were changed during the redesign.

- Confirm Pages uses **GitHub Actions**, custom domain `femrebora.com`, and **Enforce HTTPS**. Read-only checks on 8 October 2026 returned HTTPS apex 200 and `www` 301 to HTTPS apex, but HTTP apex 200 and the old GitHub domain 301 to HTTP apex (including `/blog/`). Review HTTPS enforcement before deployment. No DNS change was inferred from these results.
- If reviewing DNS, the documented `www` CNAME target remains `femrebora.github.io`, not the new apex domain. Check the existing records and the [GitHub custom-domain guidance](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) before changing them.
- After an owner-authorized deployment, verify live canonicals, feed, sitemap, social card, important routes, and an unknown route returning HTTP 404. On 8 October the live homepage canonical, feed, robots, and sitemap still used the old GitHub origin; an unknown path returned 404. Local static preview is not proof of hosting behavior.
- Verify the `femrebora.com` property in Search Console, submit `https://femrebora.com/sitemap-index.xml`, and inspect important URLs. Review the old property and Google's site-move guidance if a change-of-address action applies. Sitemap submission and structured data do not guarantee indexing or ranking. See [Google's sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## Dependency notes

- **Markdown:** Astro 7 renders Markdown with its default processor. The site needs no remark/rehype packages; heading links are added by a small client-side script instead.
- **Fonts:** the only font packages are `@fontsource-variable/newsreader` and `@fontsource-variable/dm-sans`. Each loads its latin and latin-ext subsets from `node_modules` at build time; no font is requested from a CDN at runtime.
- **CSS:** no Tailwind or utility framework. The dependency was removed after the refactor confirmed zero usage; all styling is the tokenized custom CSS described in [architecture](ARCHITECTURE.md).

Rechecked on 4 October 2026, `npm audit` reports **1 high severity** finding. The package is `http-cache-semantics@4.2.0`, inherited only through `astro@7.3.5` (`^4.2.0`): [GHSA-ch52-4w7c-c8xp](https://github.com/advisories/GHSA-ch52-4w7c-c8xp) / CVE-2026-93748. Affected versions are `<=4.2.0`. The advisory describes `max-stale` requests retrieving another user's security-zeroed cached response, including `Set-Cookie` values, from a shared cache. CVSS 3.1 score is 7.5 (CWE-524). The GitHub advisory, last modified 2 October 2026, still records `4.2.0` as the last affected version and lists no patched release.

`http-cache-semantics@4.3.0` was published on 4 October 2026. `npm audit fix` would move the lockfile to it because `4.3.0` sits outside the advisory range, but the published 4.2.0-to-4.3.0 diff does not change `max-stale` handling. It changes `Vary` matching (cited in that release as CVE-2026-93750) and adds a response status to cache hits. Do not run `npm audit fix` or `npm audit fix --force` for this finding, and do not treat `4.3.0` as the patch for GHSA-ch52-4w7c-c8xp until the advisory names a fixed version and the diff covers `max-stale`.

This project emits static files. No Astro server, user session, shared application response cache, or `node_modules` is deployed to GitHub Pages, so the cross-user cache behavior does not run in the deployed site. Revisit the lockfile before adding server rendering or authenticated content, and when an upstream release actually changes the `max-stale` behavior.
