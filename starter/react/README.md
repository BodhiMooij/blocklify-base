# React (Vite) starter files

Copy these into a Vite React app after `bun add @blocklify/base react-router-dom`.

```bash
cp node_modules/@blocklify/base/starter/react/src/App.tsx ./src/App.tsx
cp node_modules/@blocklify/base/starter/react/src/main.tsx ./src/main.tsx
mkdir -p src/pages
cp node_modules/@blocklify/base/starter/react/src/pages/PreviewPage.tsx ./src/pages/PreviewPage.tsx
cp node_modules/@blocklify/base/starter/react/.env.example ./.env
```

Set `VITE_BLOCKLIFY_ACCESS_TOKEN` in `.env`, then register `http://localhost:5173/preview` under Space → Settings → Live preview URLs.
