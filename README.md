# Myo Htet Aung — Static portfolio

A standalone Vite portfolio using HTML, CSS and vanilla JavaScript. It includes the existing Laravel portfolio's rendered content, styles, interactions, screenshots, portrait and two-page CV PDF. No PHP, database or application backend is required.

## Local development

Use Node.js 22.12 or later (Node.js 20.19 or later in the 20.x series also works).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite.

## Production build

```sh
npm run build
npm run preview
```

The build produces `dist/`, which contains the complete deployable website. The relative Vite base and relative asset paths support both repository-based GitHub Pages URLs and custom domains.

## Deploy to GitHub Pages

Use this directory as the root of a standalone GitHub repository. Include its hidden `.github/` directory and the package lockfile when copying it to your repository. The parent Laravel project is not needed.

1. Push the contents of this directory to the repository's `main` branch.
2. In the GitHub repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Open **Actions**, select **Deploy portfolio to GitHub Pages**, and run the workflow if it did not run automatically.
4. After deployment, open the URL shown in the workflow's `github-pages` environment.

The workflow installs the locked dependencies, builds the site, uploads `dist/`, and publishes it to GitHub Pages. Subsequent pushes to `main` deploy automatically.

## Edit the portfolio

- `index.html` — content, section structure, accessibility and SEO metadata.
- `src/profile.css` — existing visual design and responsive layouts.
- `src/profile.js` — sticky header and navigation behavior.
- `public/` — portrait, project images and the downloadable PDF. Replace `public/myo-htet-aung-cv.pdf` when the CV changes.

The static version is independent of the original Laravel configuration and templates. Future content changes can be made directly in this directory.
