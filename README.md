# Rebecca Biebl – Portfolio Website

Personal portfolio built with **Vue 3**, **vue-router** and **Vite**, deployed to GitHub Pages.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Deployment

Pushing to `master` triggers the GitHub Actions workflow
[.github/workflows/deploy.yml](.github/workflows/deploy.yml), which builds the
project and deploys `dist/` to GitHub Pages. The workflow can also be started
manually via `workflow_dispatch`.

## Structure

- `src/views/` – one Vue component per page
- `src/data/` – central data (projects, blog posts, bestiary)
- `src/components/` – shared components (Navbar, ShaderHero, LineNumbers)
- `public/images/` – static assets (WebP)
