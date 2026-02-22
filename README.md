# VidFlow

A lightweight React + TypeScript video hub built with Vite, Tailwind CSS and shadcn-ui. VidFlow is a small demo app for browsing and playing videos with an emphasis on accessibility and a modern UI.
Demo Video Link:https://www.loom.com/share/7e9c649743ec4a8f9e41aa9f9525d3d8

## Key features

- Responsive video feed and player
- Modern component primitives via shadcn-ui and Radix
- Tailwind-powered styling and utility classes
- TypeScript-first codebase and simple project structure

## Getting started

### Prerequisites

- Node.js (recommended via nvm)
- npm or a compatible package manager

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Run tests

```bash
npm run test
```

## Available scripts

- `dev`: Start Vite dev server
- `build`: Produce a production build
- `build:dev`: Build in development mode
- `preview`: Preview the production build locally
- `lint`: Run ESLint
- `test` / `test:watch`: Run unit tests with Vitest

## Project structure

- `src/`: Application source
  - `components/`: Reusable UI components
  - `context/`: React contexts (PlayerContext)
  - `data/`: Seed/sample data (videos)
  - `hooks/`: Custom React hooks
  - `pages/`: Route pages
- `public/`: Static assets (favicon, images)

## Customizing

- Update the app title and meta tags in `index.html`.
- Replace `public/placeholder.svg` with your brand favicon (or update the `<link rel="icon">` in `index.html`).
- Tailwind config: `tailwind.config.ts`

## Removing development helpers

If you see development-only tooling or branded assets (for example, a dev plugin or a starter favicon), check `vite.config.ts`, `index.html`, and `package.json` to remove or replace them.

## Contributing

Contributions, issues and feature requests are welcome. If you're making changes locally, open a branch and create a pull request.
