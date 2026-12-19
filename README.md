# The Vault - James Burchill

This repository is the source for the public vault at `https://vault.jamesburchill.com`.

The Vault is James Burchill’s public working notebook on building intelligent business systems. It connects observations, experiments and essays to the work behind them and preserves the broader writing archive.

The public homepage is [index.md](index.md). This README is for operating the repository.

## Publishing Model

Content is written as Markdown and published as a static site with Eleventy and GitHub Pages. The Markdown files are the source of record; the generated website is the readable public view.

On every push to `main`, GitHub Actions builds the site and deploys the generated `_site/` output to GitHub Pages.

GitHub Pages enforces HTTPS for `vault.jamesburchill.com`; keep this setting enabled so HTTP requests redirect to HTTPS.

## Source Layout

- `index.md` puts search, the six subjects, the latest three articles and subscription links on the homepage.
- `reading-paths.md` holds the six reading paths, current questions and featured collections.
- `governing-intelligent-systems.md` remains the deeper guide to the governance theme.
- `search.md` controls `/search/`, the client-side search page powered by `/search-index.json` and `/full-text-index.json`.
- `about.md` controls `/about/`.
- `content/YYYY/MM/*.md` contains dated articles, notes, and source material.
- `assets/YYYY/MM/` contains images and supporting files for dated content.
- `assets/` contains shared site assets such as logos and icons.
- `search-index.json.njk`, `feeds/vault.json.njk`, `feeds/rss.xml.njk`, `llms.txt.njk`, and `sitemap.xml.njk` generate machine-readable discovery files.
- `404.md` controls the GitHub Pages not-found page.
- `redirects.njk` generates static redirect pages for imported WordPress URLs using `original_url`.
- `legacy-redirects.njk` preserves additional reviewed aliases for existing pages; it does not restore retired content.
- `scripts/generate-provenance.mjs` writes post-build provenance files into `_site/`.
- `scripts/validate-provenance.mjs` checks the generated provenance index, per-article documents, and rendered HTML hashes.

## Create Content

Use the Makefile helper:

```sh
make content "My New Piece"
```

It creates:

```text
content/YYYY/MM/my-new-piece.md
assets/YYYY/MM/
```

To backdate or future-date a piece:

```sh
make content "My New Piece" DATE=2026-05-10
```

To preview what would be created without writing files:

```sh
make content-dry-run "My New Piece"
```

## Front Matter

New content should usually include front matter like this:

```yaml
---
title: "Example Page"
date: 2026-05-10
slug: example-page
summary: "One-sentence summary for search and previews."
topics:
  - publishing
  - markdown
status: published
original_url: ""
featured_image: ""
canonical_url: ""
---
```

Use `original_url` for imported legacy URLs. Use `featured_image` for social previews and article metadata. Leave `canonical_url` blank unless the canonical URL should deliberately point somewhere other than the generated vault URL.

## Machine-Readable Publishing

Markdown files in `content/YYYY/MM/` are canonical. JSON, RSS, `llms.txt`, and sitemap files are generated projections from that Markdown during the Eleventy build.

Generated public artefacts include:

- `/search/` for ranked article and metadata search with highlighted excerpts, subject, format and year filters, and optional newest-first ordering. The homepage submits `q` here. Only the search page loads the indexes. The reader interface excludes `test-for-2025` while preserving the shared feeds.
- `/search-index.json` for lightweight search, AI, and discovery metadata.
- `/full-text-index.json` for the public MCP library: published article bodies
  (rendered HTML without the site layout), metadata, canonical URLs, explicit
  revision dates where available, and a build timestamp. The MCP service extracts
  readable text for word-based search and source excerpts. Draft/private articles
  are excluded through the same published collection as the existing index.
- `/feeds/vault.json` for JSON Feed consumers.
- `/feeds/rss.xml` for RSS readers.
- `/llms.txt` for AI-oriented discovery.
- `/sitemap.xml` for crawler discovery.
- `/.well-known/provenance.json` for the site-level provenance index.
- `/content/YYYY/MM/slug/provenance.jsonld` for per-article provenance documents.

The sitemap includes the published articles, date archives, and curated reading/topic guides. Article `lastmod` is emitted only when an explicit `updated` or `modified` date is present. Without an explicit revision date, it is omitted; neither the publication date nor the build date is used as a fallback. Explicit revision dates also appear in article Open Graph and JSON-LD metadata.

Submit `/sitemap.xml` to Google Search Console; the successful RSS submission may also be retained. `llms.txt`, the JSON search index, and provenance files serve other consumers and are not Google sitemap submissions. Retire obsolete WordPress sitemap submissions only after confirming coverage in the current sitemap. Search Console cleanup is an external action, separate from building this repository.

The generated JSON is not maintained by hand. Run `make build` or `npm run build` locally to validate content metadata and regenerate the public artefacts into `_site/`. The GitHub Pages workflow runs the same build on every push to `main`.

After changing the full-text feed, run `node scripts/validate-full-text-index.mjs`
after the build. Publish and verify this feed before deploying an MCP version
that depends on it. Check a body-only match on the website as well.

## Provenance

The build generates machine-readable provenance for every published dated article in `content/YYYY/MM/*.md`.

The site-level index is published at:

```text
/.well-known/provenance.json
```

Each article gets a companion JSON-LD document beside the rendered page:

```text
/content/YYYY/MM/slug/provenance.jsonld
```

The provenance files include the article URL, title, source path, rendered HTML hash, created and modified timestamps, build metadata, and a future signing extension point. The hash uses SHA-256 over the rendered HTML in `_site/`, not the Markdown source, because the public page is what readers and crawlers actually receive.

Timestamps use UTC ISO-8601. `date` front matter is used for creation. `updated` or `modified` front matter is used for modification when present; otherwise the generator falls back to Git history, then build time if Git metadata is unavailable.

Signing is optional. Local builds without `PROVENANCE_SIGNING_PRIVATE_KEY_JWK` emit unsigned provenance with an explicit `signing.status` value. Builds with `PROVENANCE_SIGNING_PRIVATE_KEY_JWK` emit Ed25519 signatures and publish the matching public key at `/.well-known/provenance-key.jwk`.

`PROVENANCE_SIGNING_PRIVATE_KEY_JWK` can contain either a full Ed25519 private JWK JSON object or a 32-byte hex Ed25519 seed. The latter is the output shape from:

```sh
openssl rand -hex 32
```

Signatures cover the RFC 8785-style canonical JSON payload with the top-level `signature` field omitted. Ed25519 signatures can be verified with a public JWK from `PROVENANCE_PUBLIC_KEY_JWK` or from the generated site file `/.well-known/provenance-key.jwk`.

The expected signature shape is:

```json
{
  "signature": {
    "type": "DataIntegrityProof",
    "algorithm": "Ed25519",
    "canonicalization": "RFC8785",
    "key_id": "provenance-ed25519-2026-05",
    "created": "2026-05-12T00:00:00.000Z",
    "value": "base64url-signature"
  }
}
```

Validate provenance locally after a build:

```sh
npm run validate:provenance
```

To require signatures during validation:

```sh
npm run validate:provenance:signatures
```

## Images

Put images for a dated piece in the matching assets folder:

```text
assets/YYYY/MM/image-name.jpg
```

Reference them from Markdown with an absolute site path:

```md
![Alt text for the image](/assets/YYYY/MM/image-name.jpg)
```

Site CSS constrains article images to the text width. An image-only first paragraph in a dated article is also limited to 240px high, preserving its aspect ratio so the introduction appears sooner. Later diagrams retain their normal dimensions.

When revising an existing argument, preserve its slug and original publication date, add `updated` front matter, and include a visible review note explaining the substantive change.

## Visual Identity

The Vault shares the author site's forest green, warm ivory and parchment palette.
Muted brass is reserved for small accents and focus indicators; body text and
underlined links stay dark for reading contrast. Georgia headings pair with the
existing system sans-serif body font, without external font downloads. Shared
colours and typography are defined in `assets/stylesheets/extra.css`.
The shared layout appends a SHA-256 content version to the stylesheet URL.
Changing the CSS automatically changes that URL on the next build, so browsers
fetch the new stylesheet when they load the updated HTML. Unchanged CSS retains
its URL and can remain cached. Already-open or cached HTML updates on subsequent
navigation or normal refresh, subject to GitHub Pages' HTML cache lifetime.


## Local Preview

Install dependencies once:

```sh
npm install
```

Run the local preview server:

```sh
make preview
```

Then open the URL printed by Eleventy, usually `http://127.0.0.1:8000` or the next available port.

## Build

Run a production build locally:

```sh
make build
```

or:

```sh
npm run build
```

## Import WordPress Content

The temporary importer can pull public WordPress posts into the vault format:

```sh
make import-wordpress-dry-run
make import-wordpress
```

Review imported Markdown and images before publishing.

## GitHub Pages

In the GitHub repository settings, configure Pages to use **GitHub Actions** as the build and deployment source.

When the custom domain is ready, set `vault.jamesburchill.com` in GitHub Pages and point DNS at GitHub Pages.

## Editorial Navigation and Following

`/content/` is the Writing landing page; its chronological archive and existing
article URLs are unchanged. `subjects.njk` generates six subject pages from
topic mappings and a small set of historical slug exceptions in `scripts/editorial.cjs`.
The four original subject routes and reading-path anchors remain stable. When adding
a topic, check the subject list and update the curated paths when appropriate.

`formats.njk` generates a page per format, including `/field-notes/`. New articles
can specify `content_type` (Field Note, Essay, Experiment, Practical Guide or Case Study)
and an optional `projects` list of IDs from `scripts/editorial.cjs`, for example
`projects: [rememberthis]`. These appear in search, the Workbench at `/projects/` and
article links. The same module supplements front matter with related project IDs for existing articles. The default format
is Essay. The noindex test placeholder stays out of subject and format listings.
Keep unpublished drafts outside the public repository. For local draft previews
that must never emit a page, use `status: draft` and `permalink: false`.

The article layout shows author, format, publication date and any explicit
revision date. Article bodies are unchanged. `related_reading` can contain `{slug, reason}` entries, or `false`
to suppress recommendations. Editorial selections take precedence over a fallback
requiring two shared specific topics. Existing series/reading navigation suppresses
additional recommendations. The shared author note links to James’s professional site and JMG services. Source and provenance follow the reading actions.

`_includes/follow.njk` keeps RSS visible. The GitHub Actions repository variable
`VAULT_SUBSCRIBE_URL` points to https://subscribe.jamesburchill.com/ for double opt-in.
An empty variable hides the link on the next build. The independent Vault Mail
service owns consent, scheduling and delivery. Keep credentials and lists out of this repo.

To schedule a series, set each article to `status: published` and give it its own
`date: YYYY-MM-DD` in Toronto. Pages rebuild daily at 00:07 Toronto and on push.
Dates later than today stay out of rendered article pages, archives and feeds.
The public GitHub repository and static assets remain public. Avoid hand-written
links to unreleased pages. GitHub may delay scheduled builds.

New writing in every format enters the email schedule automatically. Set
`notify_subscribers: false` before first publication to opt out. Imported URLs
with `original_url`, pages excluded from the sitemap and pieces dated more
than seven days ago stay out. The search index exposes eligibility and the
optional public `email_intro` that replaces the summary in a digest. Previously
recorded URLs never queue again. Review new pieces at
https://subscribe.jamesburchill.com/admin after the next 15-minute scan.
The default send time is 10 a.m. Toronto, with a final scan before delivery.
Later discoveries go into the next digest. Move or exclude individual pieces,
change delivery for the whole mailing, send now, skip a mailing or pause delivery.
Subscribers receive at most one digest per Toronto day.

`/books-resources/` links to the verified featured book, learning guides and public
MCP connection instructions. No earlier book catalogue has been invented.

After a build, run `node scripts/validate-editorial.mjs` alongside the provenance
and full-text validators. Release remains the existing push-to-main GitHub Pages
workflow; local implementation does not authorize a commit, push or deployment.

## Cross-site Naming and Links

Use **James Burchill** for the author and **The Vault** for the writing destination.
**Writing** names the Vault’s `/content/` index, not a separate publication.
The author site introduces James and his work; the Vault holds essays, field notes,
practical guides and resources. Because Drift Happens is the drift/governance
framework and Governing Intelligent Systems is a reading guide within the Vault.
The Workbench opens with self-hosted, open-source editions of Bookkeeper Bound,
RememberThis.Email and Driftinel at `/projects/#open-source`. Keep product sites
and public repositories in `scripts/editorial.cjs`. Telemetry Sentinel remains
under engineering experiments and prototypes.

Use lowercase HTTPS URLs with trailing slashes for cross-site page links:
`https://jamesburchill.com/`, `https://vault.jamesburchill.com/`,
`https://becausedrifthappens.com/` and `https://driftinel.com/`.
Use local paths within each site, and preserve existing article URLs and anchors.
The public MCP connection guide lives at `https://jamesburchill.com/mcp/`;
the separate MCP service address remains `https://mcp.jamesburchill.com`.
Shared visual cues are forest green `#263d31`, ivory `#fbf8ef`, parchment
`#e9e2d5`, muted brass `#a17f4e` and Georgia headings, with sans-serif body text.

## Default sharing image and favicon

The shared layout uses the approved `assets/vault-social-2026-11-17.png` (1200 × 630) for pages
without a featured image. `assets/vault-social-2026-11-17.svg` is its editable source.
The card introduces essays and field notes with forest-green and teal lettering
on warm ivory. Earlier sharing assets remain available. Article-specific featured images remain in use; their dimensions
are not assumed to match the default card. Image alt metadata uses
`featured_image_alt` when supplied, otherwise the page title.

The Vault uses local copies of James Burchill’s maker’s mark from jamesburchill.com.
The header uses `assets/jb-monogram.svg`. The browser selects the 64 × 64
`assets/favicon-light.png` or `assets/favicon-dark.png` according to the preferred
colour scheme. The rampant lion represents JMG.

## Sharing and favicon verification — November 4, 2026

The new default card, sharing metadata, and square lion favicons were published
in `b426554`. The local Eleventy build, deployment provenance validation, and
GitHub Pages deployment passed. The live card and both favicon files load over
HTTPS and match the source assets. LinkedIn Post Inspector was refreshed and
visually verified with the sharper card. Native Facebook and X previews and
Google’s displayed favicon were not verified.

Article-specific featured images remain in use. The generated homepage metadata
and a representative article were checked to confirm that default-card
dimensions are not incorrectly applied to article artwork. Existing visible
header/logo assets were preserved. No Search Console settings were changed for
the Vault during this work; no further sharing or favicon fixes are pending.

## Homepage drift alignment — November 16, 2026

The homepage keeps the Vault’s broad business, technology, and judgement focus while introducing drift as a recurring thread across the writing. The author introduction links to James’s personal site. The deeper-framework section distinguishes the public doctrine and technical reading guide from JMG’s practical services and the product family. Driftinel is invitation-only, Telemetry Sentinel invites tailored monitoring proposals, and BaileyBot is waitlist-only. Selected starting points, reading paths, recent-writing generation, RSS/subscription paths, and article content are unchanged.

The change is limited to homepage body copy and this handoff. Homepage front matter, shared templates/configuration, metadata, canonical URLs, article sources, images, and SEO/discovery machinery are preserved.

Validation: `npm run build`, provenance validation, and full-text-index validation pass for 113 published articles. Compared all 113 article sources and rendered article pages against the pre-change build: byte-identical. Search/full-text/JSON-feed article data, sitemap URLs, and homepage title/metadata/canonical are preserved; homepage links/anchors pass checks. Desktop and mobile layouts were inspected, with no horizontal overflow at 390 pixels and homepage images loaded.

## Cross-site sharing and SEO audit — November 16, 2026

Homepage and About metadata now describe the broad writing library through business, technology, judgement, and drift. Those two pages use the new `assets/vault-social-drift.jpg` sharing card, with editable SVG source and explicit alt text. The existing logo/artwork and author identity are retained, with “Understanding change. Keeping intent in view.” Article Markdown, article metadata/templates, existing fallback artwork, feeds, canonical URLs, sitemap paths, and other site pages remain unchanged. The product family is already introduced on the homepage; the preview remains author/library focused.

Validation for the sharing audit: 1200×630 artwork was rendered and visually inspected, with no clipped text. Metadata, canonicals, JSON-LD, local links, and unchanged visible body copy passed targeted checks. Vault additionally passed its build/provenance/full-text validations and preserved all 113 article sources/rendered pages and article feed entries. Bailey’s explicit seven-file artifact was assembled and checked locally. James authorized publication, commit, and push; native platform preview caches and search rankings require separate verification.

## Approved sharing and search refresh — November 17, 2026

Homepage and site-wide fallback metadata describe the writing library through business, technology and judgement. Homepage/About and fallback previews use the approved `assets/vault-social-2026-11-17.png` card, with editable SVG retained. Article titles, summaries, explicit artwork and canonical URLs remain page-specific. About and four subject pages have distinct descriptions; About now says four decades. Landing pages supply author, website and page identity schema. The published Test for 2025 placeholder retains its URL and file, with `noindex, follow` and `sitemap: false`; the sitemap template honours that explicit flag. It remains available through existing archives and feeds.

Validation: Eleventy build, provenance, full-text-index and editorial validators passed for all 113 articles. Generated canonicals, article titles and explicit featured artwork are preserved across 245 existing HTML pages; visible main content changes only the approved About biography wording. The four subject descriptions are distinct. The placeholder is served with `noindex, follow` and excluded from the sitemap.
