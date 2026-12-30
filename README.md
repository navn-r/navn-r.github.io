# [navn.me](https://navn.me/)

[![Build & Deploy](https://github.com/navn-r/navn-r.github.io/actions/workflows/main.yml/badge.svg?branch=main)](https://github.com/navn-r/navn-r.github.io/actions/workflows/main.yml)

Navinn Ravindaran’s portfolio recreates a Windows XP desktop on a Compaq CRT monitor.

[![The full desktop on the CRT and the paper that extends from the glass in a narrow window](https://navn.me/preview.png)](https://navn.me/)

## Local development

Install Bun and Node.js 22.12 or newer. Then run these commands.

```sh
bun install
bun run dev
```

Vite starts the development server at http://localhost:5173 by default.
React updates the page when you edit a component.

## Commit messages

Use [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).
For example, use `feat(monitor): add a glass edge` or `fix: keep printed text in place`.
Leave a blank line before the body. Use `!` before the colon or a `BREAKING CHANGE:` footer for a breaking change.

With Git 2.54 or newer, `bun install` registers local checks for commits and pushes.
Run `bun run commits:check` to check the history of the current branch.
GitHub Actions checks the history on each branch push and pull request. Only `main` can deploy.

## Page content

- Edit the bio and secondary links in `src/app/App.tsx`.
- Edit the profile details and primary links in `src/app/profile.ts`. React uses these values for the page and its structured data.
- Edit the page title and search description in `index.html`.

In `src/main.tsx`, React renders `App` inside the Windows XP window.
Edit the window and clock in `src/desktop/` and the CRT in `src/monitor/`.

## Production build

```sh
bun run format
bun run format:check
bun run build
bun run preview
```

The build script checks the TypeScript files. React renders the page to `dist/index.html`
at build time. Vite writes the stylesheet and images to `dist/assets` with content hashes in their filenames.
The script in `index.html` starts the CRT warm-up. The browser draws the paper and its shadow immediately.
The paper brightens in the first 480 ms. As the screen warms up, the glass casts amber light and then cool light onto the top of the paper.
User input or a window resize ends the animations. The browser skips them when you request reduced motion or disable JavaScript.
The script in `src/browser/production.ts` prints the console greeting, sets the local clock, and measures how far the desktop extends below the glass.
CSS uses this distance to adjust the light and shadow on the paper. With JavaScript disabled, the browser estimates the effect from the viewport width.
The clock shows 10:16 PM when you disable JavaScript.

At viewport widths of 49rem or more, browsers that support CSS style queries skip the paper and ink images when the desktop fits inside the glass.
At smaller widths, the browser requests both images before the CRT starts so that the texture is ready when the paper appears.

After a push to `main`, GitHub Actions builds the site and captures both layouts in Chromium.
GitHub Pages publishes `preview.png` with the site. This README links to that image.

To reproduce the image locally, run `bun run preview:png` after `bun run build`.
The script uses Google Chrome on macOS. On other systems, install the browser first with
`bunx playwright install --with-deps --only-shell chromium`.

See the [license](LICENSE) and [Windows XP asset credits](public/windows-xp-notice.txt).
