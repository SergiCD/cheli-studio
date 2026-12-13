# Cheli Studio

My portfolio as a frontend developer with a design background. It shows the projects I build outside work: web apps, interactive experiments, launch landings and brand sites.

**Live:** [cheli-studio.vercel.app](https://cheli-studio.vercel.app)

![The list view: name, bio, stack and selected work](docs/list.jpg)

## Two ways to see it

The site has two views of the same content, so a visitor can choose how much time they have.

- **The list** (`/`) is the quick version: who I am, my stack, where I have worked and studied, the languages I speak and every project as a line of text. Hovering a project shows a preview of it.
- **The 3D version** (`/3d`) is the long way round: a WebGL scene with glass shapes, a fluid background and the projects laid out as chapters.

![The 3D version: a glass "hola" over a fluid background](docs/3d.jpg)

Both views read from the same data files in `src/data/`, so a new project only has to be added once:

| File | What it holds |
|---|---|
| `projects.ts` | Every project: name, year, link, stack and thumbnail |
| `profile.ts` | Stack, background, languages and the Cheli Vault link |
| `site.ts` | The texts of the site |

## How the 3D part works

The glass shapes start as flat SVG drawings in `public/shapes/`. `WebGLBackground.tsx` reads each outline, extrudes it into a 3D object with rounded edges and gives it a glass material. The "hola" was made from a font: a small script, `scripts/3d/palabra-a-svg.swift`, turns a word typed in TikTok Sans into an SVG outline.

The scene is built with Three.js through React Three Fiber, which lets you describe 3D objects as React components.

## Run it locally

You need Node.js 22 (the exact version is in `.nvmrc`).

```bash
npm ci
npm run dev
```

Then open the address the terminal shows.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the local server |
| `npm run build` | Checks the types and builds the static site into `dist/` |
| `npm run verify` | Checks that every image and font the code mentions exists, then builds |
| `npm run preview` | Serves the build, to check it before publishing |

Every push and pull request runs `npm run verify` on GitHub Actions. Merging into `main` publishes the site on Vercel.

## Project thumbnails

The project images in `public/work/cheli/` are generated, not made by hand. `scripts/thumbnails.mjs` opens each project in a browser with Playwright, takes a screenshot and places it on a coloured plate, so they all share the same format.

The picture shown when someone shares the link, `public/img/og.jpg`, is made the same way from the 3D opening, with `scripts/og-image.mjs`.

## Stack

React 19, TypeScript, Vite, Three.js with React Three Fiber, Motion and Lenis for smooth scrolling.

Fonts: TikTok Sans, Geist Mono and Departure Mono, all under the SIL Open Font License.
