---
name: TypeScript interface imports in Vite native ESM
description: Why all TypeScript interface/type imports must use `import type` in Vite projects.
---

**Rule:** Always use `import type { Foo }` when importing TypeScript interfaces or types that are only used as type annotations.

**Why:** Vite serves files as native ES modules. The browser's native ESM runtime validates exports at load time. TypeScript interfaces are erased at compile time and produce no runtime exports. If a file does `import { Movie } from './models'` (without `type`), the browser throws: "The requested module does not provide an export named 'Movie'". esbuild normally handles this, but in certain Vite configurations the native ESM check fires before esbuild erasure completes.

**How to apply:**
- Service files: already use `import type` correctly
- Page files that import model interfaces: must use `import type { Movie, User, Review } from '../models'`
- Component files: same rule — `import type { Movie } from '../../models'`
- Fix with: `sed -i "s/^import { Movie }/import type { Movie }/" <file>`
