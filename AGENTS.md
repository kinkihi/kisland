# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview
Personal portfolio site for 韩静烨 (Jing) / **Kisland**. Astro static site with React islands for interaction and Motion for scroll/page transitions. Copy lives in `src/content/` (Chinese primary). Hosted on **Vercel** (root path).

### Development Commands
- **Install**: `npm install`
- **Dev**: `npm run dev` — serve at `http://localhost:4321/`
- **Build**: `npm run build` — writes `dist/`
- **Preview**: `npm run preview`
- **Lint/test**: No dedicated test framework; validate with `npm run build`

### Non-obvious Caveats
- **Base path**: Root `/` (no `base` in `astro.config.mjs`). Do not reintroduce `/kisland` unless intentionally targeting a subdirectory host.
- **Deploy**: Vercel project `kisland` (team `kisland-projects`), Astro preset; output `dist/`.
- **Public repo**: Never commit internal D5 metrics, Feishu/Figma private links, or non-public screenshots. Use placeholders in `src/content/zh.ts`.
- **Content layer**: Edit copy in `src/content/zh.ts`; switch locale later via `src/content/index.ts`.
- **Reduced motion**: UI must keep working when `prefers-reduced-motion: reduce` is set.
