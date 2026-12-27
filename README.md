# TinkerBlazed Projects

A personal retro-inspired static website: Home, Projects, Links, and Dev Log.

The site uses ordinary HTML and a shared CSS stylesheet; one tiny theme preference script, no third-party fonts, tracking, or build step. GitHub Pages serves the repository root. For a local preview, run `python -m http.server 8765 --bind 127.0.0.1` in the checkout, then visit `http://127.0.0.1:8765/`.

Keep navigation and the page shell consistent across all four pages. Only include publicly accessible repositories in the directory. Review changes to public content before publishing.

## Files
- `index.html`: homepage
- `projects.html`: public project directory
- `links.html`: curated external resource directory
- `devlog.html`: public site updates
- `assets/site.css`: shared design tokens, layout, and responsive rules
- `assets/favicon.svg`: original site mark
- `assets/theme.js`: system/light/dark preference, saved only in the browser
