---
name: Tailwind v4 Vite setup
description: How to correctly configure Tailwind CSS v4 in a Vite project — plugin, CSS syntax, and theme tokens.
---

**Rule:** Use `@tailwindcss/vite` as the Vite plugin. Never use `tailwindcss` as a PostCSS plugin in v4.

**Why:** Tailwind v4 moved the PostCSS integration to a separate `@tailwindcss/postcss` package, and the recommended Vite approach is the dedicated `@tailwindcss/vite` plugin. Using the old PostCSS approach throws: "It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin."

**How to apply:**
1. `npm install @tailwindcss/vite`
2. In `vite.config.ts`: `import tailwindcss from '@tailwindcss/vite'` and add `tailwindcss()` to plugins array (before react())
3. Set `postcss.config.js` to `export default {}` (empty)
4. In `index.css`: use `@import "tailwindcss"` at the top
5. Use `@theme inline { --color-primary: hsl(var(--primary)); ... }` to map CSS custom properties to Tailwind utility names
6. Use `@custom-variant dark (&:where(.dark, .dark *));` for dark mode class strategy
7. Define HSL values in `:root` and `.light` selectors
