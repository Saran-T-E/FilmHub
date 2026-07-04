---
name: CineVerse Stack & Config
description: Key non-obvious config facts for the CineVerse React+Vite project
---

## Rules

- **Tailwind v4**: Uses `@tailwindcss/vite` plugin. `postcss.config.js` is empty (`export default {}`). Tailwind config lives in `client/src/index.css` with `@theme inline` block.
- **ESM runtime errors**: ALL TypeScript model interface imports MUST use `import type`. Plain `import` causes runtime crashes in this ESM setup.
- **Dark mode**: Uses `.dark` class on `<html>` via ThemeContext. CSS uses `@custom-variant dark (&:where(.dark, .dark *))`.
- **Path alias**: `@/` → `client/src/`. Workflow: `cd client && npm run dev` on port 5000.
- **Vite config**: `server.allowedHosts: true` required for Replit proxy iframe.
- **Auth**: `localStorage` keys: `cineverse_token` + `cineverse_user`. `AuthContext` exports `setUser`.

**Why:** Tailwind v4 dropped PostCSS-based config; ESM strict mode doesn't allow re-exporting types as values.
