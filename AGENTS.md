# Project rules

- Keep Vite client type declarations in `src/vite-env.d.ts` so stylesheet and asset imports are recognised by TypeScript.
- Preserve the `build:dev` package script because the preview publishing pipeline invokes it.