# Next.js starter files

Copy these into a new App Router app after `bun add @blocklify/base`.

```bash
cp -R node_modules/@blocklify/base/starter/nextjs/app ./app
cp node_modules/@blocklify/base/starter/nextjs/.env.example ./.env.local
```

Set `BLOCKLIFY_ACCESS_TOKEN` in `.env.local` to a read token from Admin → Access tokens.

Register your `/preview` URL under Space → Settings → Live preview URLs.
