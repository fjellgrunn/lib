# @fjell/lib · Integration

Combines storage operations with application validation, hooks and operation context. Use the same rules when more than one service or route reads and writes an Item.

[npm 5.0.4](https://www.npmjs.com/package/@fjell/lib/v/5.0.4) · [Release source](https://github.com/fjellgrunn/lib/tree/cf468d794f49b43937f4757510bfb66f3920a7d0) · [Manifest](https://github.com/fjellgrunn/lib/blob/cf468d794f49b43937f4757510bfb66f3920a7d0/package.json)

[Run the example](https://github.com/fjellgrunn/lib/blob/working/.github/README.md) · [Source](lib.mjs)

## Define read and write operations

An update may permit changes to a category while preserving the original amount. Apply that rule to the authoritative Item. If the rule depends on a previous read, check the write condition in storage.

| API | Use |
| --- | --- |
| `createLibrary`, `createLibraryFactory` | Construct an operation library with the implementation and options for a record type. |
| `createOperationContext` | Track in-progress keys while evaluating related operations. Clear each key on success or failure. |

A validation hook can reject an invalid change. Concurrent writes still need a transaction or a conditional operation in the adapter.

## Direct dependencies

Declared Fjell dependencies in the [release manifest](https://github.com/fjellgrunn/lib/blob/cf468d794f49b43937f4757510bfb66f3920a7d0/package.json).

- [`@fjell/core`](https://getfjell.com/core.html?language=typescript) · `5.0.3`
- [`@fjell/logging`](https://getfjell.com/logging.html?language=typescript) · `5.0.2`
- [`@fjell/registry`](https://getfjell.com/registry.html?language=typescript) · `5.0.3`
- [`@fjell/types`](https://getfjell.com/types.html?language=typescript) · `5.0.1`
- [`@fjell/validation`](https://getfjell.com/validation.html?language=typescript) · `5.0.3`

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/lib/blob/working/docs/lib.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/lib` and confirm `5.0.4`. Match the installed version to the [release source](https://github.com/fjellgrunn/lib/tree/cf468d794f49b43937f4757510bfb66f3920a7d0) before comparing behavior.
3. Submit a permitted category change and a forbidden amount change. Inspect the stored record after each request. Verify that a competing update cannot silently overwrite a more recent change.

## Track an operation by its complete key

Track a nested operation in one request context. Clear it in a finally block. This flag is local to the context and cannot lock a database row.

Save [lib.mjs](https://github.com/fjellgrunn/lib/blob/working/docs/lib.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/lib@5.0.4
node lib.mjs
```

```js
import { createOperationContext } from "@fjell/lib";

const context = createOperationContext();
const key = { kt: "account", pk: 0 };
context.markInProgress(key);
try {
  console.log(context.isInProgress(key), context.isInProgress({ ...key, pk: 1 }));
} finally {
  context.markComplete(key);
}
console.log(context.isInProgress(key));
```

Expected output

```text
true false
false
```

## Related APIs

- [Route parameters and authorization](https://getfjell.com/express-router.html?language=typescript)
- [Resolve an operation by coordinate](https://getfjell.com/registry.html?language=typescript)
- [Map an Item to SQL](https://getfjell.com/lib-sequelize.html?language=typescript)
- [Document paths and write conditions](https://getfjell.com/lib-firestore.html?language=typescript)
- [File layout and writer coordination](https://getfjell.com/lib-fs.html?language=typescript)
- [Object names and conditional writes](https://getfjell.com/lib-gcs.html?language=typescript)

[API reference](https://getfjell.com/lib.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-lib) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-lib) · [Tests](https://getfjell.com/lib.html?language=typescript#reference-check)

<details>
<summary>Develop the original documentation site</summary>

# Fjell Lib Documentation Website

This is the documentation website for [@fjell/lib](https://www.npmjs.com/package/@fjell/lib), built with React, TypeScript, and Vite.

## Development

### Prerequisites

- Node.js 22+
- npm

### Setup

```bash
# Install dependencies
cd docs
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3002`

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch
```

## Deployment

The website is automatically deployed to GitHub Pages when changes are pushed to the `main` branch. The deployment workflow:

1. Builds the fjell-lib library
2. Copies documentation files (README, examples, release notes) to the public directory
3. Builds the React application with Vite
4. Deploys to GitHub Pages

## Structure

- `src/App.tsx` - Main application component with navigation and content rendering
- `src/main.tsx` - React application entry point
- `src/App.css` - Main stylesheet with responsive design
- `src/index.css` - Base styles and CSS variables
- `public/` - Static assets including the fjell icon
- `.github/workflows/deploy-docs.yml` - GitHub Pages deployment workflow

## Content Sections

The website includes four main sections:

1. **Foundation** - Core concepts and philosophy
2. **Getting Started** - First steps with Fjell Lib
3. **Examples** - Code examples and usage patterns
4. **Architecture** - Library design and patterns

Content is fetched from:
- Main README (generated during build)
- Examples README from `../examples/README.md`
- Release notes from `../RELEASE_NOTES.md`
- Package version from `../package.json`

## Features

- Responsive design for desktop and mobile
- Syntax highlighting for code blocks
- Fullscreen image viewing
- Navigation between sections
- Loading states
- Fallback content when files aren't available

The website follows the same design system as the fjell-registry documentation for consistency across the Fjell ecosystem.

</details>
