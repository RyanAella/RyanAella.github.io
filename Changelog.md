# Portfolio/Website

## [0.2.3] - 2026-10-02

### Added

- **SEO & Meta**: Real page title, meta description, Open-Graph tags and an SVG favicon.
- **Blog**: Blog page now renders the posts from `src/data/blog.js` instead of a static "coming soon".
- **README**: Setup and deployment instructions for the repository.
- **Dependabot**: Weekly npm dependency updates via `.github/dependabot.yml`.

### Changed

- **Images**: Project/blog images converted to WebP (~2.4 MB → ~200 KB) with lazy loading.

### Fixed

- **Project Detail**: Unknown project IDs now show a "Project not found" page with a link back to the gallery.
- **Accessibility**: Mobile menu is now a real `<button>` with `aria-label`/`aria-expanded`.

## [0.2.2] - 2026-10-02

### Fixed

- **Deployment Workflow**: Trigger branch corrected from `main` to `master` so pushes actually deploy to GitHub Pages.
- **Broken Images**: Removed references to non-existent gallery images in `projects.js`; blog image now points to an existing asset.
- **Navigation**: Added missing "Home" menu item.

### Added

- **KITE II Project Page**: New entry in the projects gallery linking to the `HHN/Kite` repository.

### Changed

- **Dependencies**: Upgraded to Vue 3.5, vue-router 4.6, Vite 7 and @vitejs/plugin-vue 6; boxicons now bundled via npm instead of the unpkg CDN.
- **Skills**: Web stack now lists Vue 3, Vite and GitHub Pages.
- **Cleanup**: Removed unused Jekyll leftovers (`_config.yml`, `_posts/`); package version aligned with this changelog (0.2.2).

## [0.2.1] - 2025-07-10

### Fixed

- **Shader Resource Management**: Added `cancelAnimationFrame` in `ShaderHero.vue` to prevent memory leaks and background processing when navigating away from the component.
- **WebGL Stability**: Improved the render loop to verify the canvas context before execution.

## [0.2.0] - 2025-04-15

### Added

- **Vue.js & Vite Migration**: Complete architectural overhaul from static HTML to a modern Vue 3 Single Page Application (SPA).
- **Global Shader Background**: Integrated `ShaderHero.vue`, a generative WebGL background using FBM (Fractal Brownian Motion) and noise functions to reflect graphics engineering expertise.
- **Dynamic Project Details**: Created `ProjectDetailView.vue` to provide deep dives into technical challenges, "Lessons Learned," and tech stacks for individual projects.
- **Centralized Data Management**: Introduced `src/data/projects.js` as a single source of truth for project metadata.
- **Reusable UI Components**:
  - `LineNumbers.vue`: Automates the code-editor aesthetic across all views.
  - `Navbar.vue`: Centralized navigation with active route detection.
- **Legal Compliance**: Added `ImpressumView.vue` and `PrivacyView.vue` to meet professional standards.
- **Interactive Skills**: Added hover-active skill tags in `SkillsView.vue` for better engagement.

### Changed

- **About Page Redesign**: Transformed the linear layout into a "Bento-box" grid, featuring a Polaroid-style profile card and an interactive terminal diagnostic log.
- **Education Timeline**: Refactored the education and career sections to be data-driven, allowing for easier updates and better consistency.
- **Unified UX**: Standardized header heights (25vh) across all pages and improved content spacing (margin-top fixes) for better readability.
- **Asset Pipeline**: Migrated images and assets to the Vite-standard `public` folder structure.

### Fixed

- **Z-Index & Navigation**: Resolved a critical issue where content-flow overshot the header, blocking navigation links.
- **Font Rendering**: Applied hardware acceleration (`translateZ`) and smoothing hacks to fix "krakelige" (aliased) text rendering on rotated sections.
- **Router Stability**: Fixed 404/MIME-type errors caused by missing Vue components during the initial migration phase.

### Removed

- Obsolete static HTML files in the `sites/` directory.
- Legacy `script.js` and manual line-numbering strings.

## [0.1.1] - 2025-03-13

### Added

- Introduced `EnvironmentGeneratorEditor` to enhance the user interface for terrain generation settings.

### Changed

- Added new project pictures (still need to be optimised).

### Fixed

- Fixed broken sites links.
