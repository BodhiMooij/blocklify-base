# @blocklify/base

Frontend SDK for [Blocklify](https://www.blocklify.app): Content API client, live preview, field helpers, and starter blocks.

The API origin is built in (`https://www.blocklify.app`). Themes only need an access token.

## Install

```bash
bun add @blocklify/base
# or: npm install @blocklify/base
```

Peer dependencies: `react` and `react-dom` (≥18).

## Setup

```bash
# .env.local
BLOCKLIFY_ACCESS_TOKEN=blocklify_…
```

## New Next.js site

```bash
bunx create-next-app@latest my-blocklify-site
cd my-blocklify-site
bun add @blocklify/base
cp -R node_modules/@blocklify/base/starter/nextjs/app ./app
cp node_modules/@blocklify/base/starter/nextjs/.env.example ./.env.local
```

Set `BLOCKLIFY_ACCESS_TOKEN`, then register your `/preview` URL under Space → Settings → Live preview URLs.

## Your own theme blocks

```ts
import {
    BlocklifyEntryView,
    BlocklifyPreview,
    asString,
    blocklifyAssetUrl,
    createBlocklifyClient,
    createBlockMap,
    resolveLink,
    type BlocklifyBlockProps,
} from "@blocklify/base";

export function Hero({ block, BlocklifyEditable = {}, assetBaseUrl }: BlocklifyBlockProps) {
    const headline = asString(block.headline);
    const image = blocklifyAssetUrl(block.image, assetBaseUrl);
    const link = resolveLink(block.cta_link);
    return <section {...BlocklifyEditable}>{/* … */}</section>;
}

export const blockMap = createBlockMap({ hero: Hero });

const client = createBlocklifyClient({
    accessToken: process.env.BLOCKLIFY_ACCESS_TOKEN!,
});
```

Use `blockMap` with `BlocklifyPreview` on `/preview`, and `BlocklifyEntryView` for the public page.

## Release

1. Bump `version` in `package.json` on `main`.
2. Tag the release: `git tag v0.1.1 && git push origin main --tags`.
3. GitHub Actions `publish.yml` publishes to npm (configure an [npm Trusted Publisher](https://docs.npmjs.com/trusted-publishers/) for this repo + workflow file `publish.yml`).
