# Kisland

韩静烨（Jing）的求职作品集站点。Astro 静态站，中文文案为主，内容与版式分离，便于后续补英文与正式素材。

## 本地运行

```bash
npm install
npm run dev
```

开发服务器默认：`http://localhost:4321/`。

```bash
npm run build    # 输出到 dist/
npm run preview  # 预览构建结果
```

## 编辑内容

所有公开文案与占位指标在内容层，不散落在组件里：

- `src/content/zh.ts` — 中文文案、案例结构、占位 metrics / media 标签
- `src/content/types.ts` — 类型
- `src/content/index.ts` — 当前语言入口（日后可加 `en.ts` 并在此切换）

替换素材时：

1. 把正式图片 / 视频放进 `public/`（或可公开的 CDN）
2. 在内容层把媒体占位标签换成真实资源描述，并扩展 `MediaPlaceholder.astro` 或改为 `<img>` / `<video>`
3. **不要**提交内部看板数字、飞书 / Figma 私链、未确认可公开的截图

## 部署

目标宿主：**Vercel**（项目 `kisland`，team `kisland-projects`，已关联本仓库，Framework Preset: Astro）。

- 构建命令：`npm run build`（即 `astro build`）
- 输出目录：`dist/`
- `astro` 在 `dependencies` 中，Vercel 可直接执行构建
- 站点从根路径 `/` 提供（`astro.config.mjs` 未设置 `base`）
- 生产域名确定后，可在 `astro.config.mjs` 设置 `site: 'https://…'`

也可用同一静态产物部署到 Cloudflare Pages 等根路径宿主。

## 技术栈

- Astro 7（静态输出）
- React 岛屿（滚动显现、磁吸链接、太阳位置 Lab）
- Tailwind CSS 4 + 自定义设计变量
- Motion（`motion`）做揭示与过渡；尊重 `prefers-reduced-motion`

## 页面结构

- `/` — 首页：职责开场 → Render → Arco → Lite → Lab → 页尾联系
- `/work/render` · `/work/arco` · `/work/lite` — 案例
- `/lab/sun-position` — 交互概念「太阳位置」（未上线）
