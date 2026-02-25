# AGENTS.md

## Cursor Cloud specific instructions

### Project Overview
This is a minimal Jekyll/GitHub Pages static site using the **Cayman** theme (`jekyll-theme-cayman`). The site content comes from `README.md` / `index.md` and is configured via `_config.yml`.

### Development Commands
- **Build**: `bundle exec jekyll build`
- **Serve (dev)**: `bundle exec jekyll serve --host 0.0.0.0 --port 4000`
- **Lint/test**: No dedicated linting or test frameworks; validation is done via `bundle exec jekyll build` (fails on invalid Liquid/Markdown/config).

### Non-obvious Caveats
- **GitHub Pages vs local Jekyll**: GitHub Pages automatically renders `README.md` as the site index. Local Jekyll does **not** do this — an `index.md` with YAML front matter (`layout: default`) is needed for the homepage to render with the theme. The `index.md` file in this repo serves this purpose.
- **Sass deprecation warnings**: The Cayman theme uses `@import` which triggers Dart Sass deprecation warnings. These are cosmetic and do not affect the build.
- **Ruby system gems**: Ruby and gems are installed system-wide via `sudo`. Use `sudo gem install` or `sudo bundle install` if adding new gems.
- **Auto-regeneration**: `jekyll serve` watches for file changes and rebuilds automatically. No restart needed when editing `.md` files.
