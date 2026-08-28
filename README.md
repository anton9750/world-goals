# FN's Verdensmål

A React website based on the UN Sustainable Development Goals (SDGs). The site presents information about the 17 goals, educational resources, FAQ content, and individual goal pages with embedded videos.

## Tech Stack

* React
* TypeScript
* Vite
* React Router
* Styled Components
* ESLint

## Features

* Overview of all 17 Sustainable Development Goals
* Individual pages for each goal
* Embedded SDG videos
* Navigation between individual goals
* Education page
* FAQ page
* Contact page
* Login page
* Custom goal page
* 404 / not found page
* Responsive layout
* Page-specific SEO titles and descriptions

## Project Structure

```text
src/
├── assets/          # Images, logos and other static assets
├── components/      # Shared UI components
├── data/            # SDG content and local goal images
├── pages/            # Individual application pages
├── router/           # Application routes
└── styled/           # Global styles and theme
```

## Getting Started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will then be available at the local development URL shown by Vite.

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server.

### Build

```bash
npm run build
```

Builds the application for production.

### Lint

```bash
npm run lint
```

Runs ESLint to check the project for code issues.

### Preview

```bash
npm run preview
```
Previews the production build locally.