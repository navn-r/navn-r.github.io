# [navn.me](https://navn.me/)

[![Build & Deploy](https://github.com/navn-r/navn-r.github.io/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/navn-r/navn-r.github.io/actions/workflows/main.yml)

Navinn Ravindaran’s portfolio recreates a Windows XP desktop on a Compaq CRT monitor.

## Local development

Install Bun and Node.js 22.12 or newer. Then run these commands.

```sh
bun install
bun run dev
```

Vite starts the development server at http://localhost:5173 by default.
React updates the page when you edit a component.

## Page content

- Edit the bio and secondary links in `src/components/Home/Home.tsx`.
- Edit the profile details and primary links in `src/profile.ts`. The page and its structured data use the same values.
- Edit the page title and search description in `index.html`.

## Production build

```sh
bun run format
bun run format:check
bun run build
bun run preview
```

The build script checks the TypeScript files. React renders the page to `dist/index.html`
at build time. Vite writes the stylesheet and images to `dist/assets` with content hashes in their filenames.
The browser runs one inline script from `src/browser.ts` for the console greeting and the local clock.
The page works with JavaScript disabled, but the clock stays blank.

GitHub Actions builds and deploys the site to GitHub Pages after a push to `main`.

See the [license](LICENSE) and [Windows XP asset credits](public/windows-xp-notice.txt).
