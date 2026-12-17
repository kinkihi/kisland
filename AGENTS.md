# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview
Personal portfolio site for 韩静烨 (Jing) / **Kisland**. Astro static site with React islands for interaction and Motion for scroll/page transitions. Copy lives in `src/content/` (Chinese primary).

### Development Commands
- **Install**: `npm install`
- **Dev**: `npm run dev` — serve at `http://localhost:4321/kisland/` (GitHub Pages `base`)
- **Build**: `npm run build` — writes `dist/`
- **Preview**: `npm run preview`
- **Lint/test**: No dedicated test framework; validate with `npm run build`

### Non-obvious Caveats
- **Base path**: `astro.config.mjs` defaults `base` to `/kisland` for GitHub Pages. Override with `PUBLIC_BASE_PATH=/` for root hosts (Vercel / Cloudflare Pages).
- **Public repo**: Never commit internal D5 metrics, Feishu/Figma private links, or non-public screenshots. Use placeholders in `src/content/zh.ts`.
- **Content layer**: Edit copy in `src/content/zh.ts`; switch locale later via `src/content/index.ts`.
- **Reduced motion**: UI must keep working when `prefers-reduced-motion: reduce` is set.
