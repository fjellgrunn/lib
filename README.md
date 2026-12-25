[![Fjell Lib · TypeScript. Operations for your data model.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/lib.jpg)](https://getfjell.com/lib.html?language=typescript)

[Field guide](https://getfjell.com/lib.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-lib) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-lib) · [For agents](https://getfjell.com/agents.html)

# @fjell/lib

> Define the operations an application actually needs. Treat a duplicate create, a missing update and a retry as separate cases.

Server-side data operations library for Fjell.

## Installation

```bash
npm install @fjell/lib @fjell/core @fjell/registry
```

## Fjell 5

The [migration guide](https://getfjell.com/v5-preview.html) lists the published libraries, supported runtimes and changes to storage behavior. Check your adapters and verify that the application resolves one copy of `@fjell/core`.

## Quick Start

```typescript
import { createLibrary } from '@fjell/lib';
import { createRegistry } from '@fjell/registry';

// Define your data model
interface User {
  kt: 'user';
  pk: string;
  name: string;
  email: string;
}

// Create operations implementation
const userOperations = {
  async create(item) { /* ... */ },
  async get(key) { /* ... */ },
  async update(key, item) { /* ... */ },
  async remove(key) { /* ... */ },
  async all(query) { /* ... */ },
  async one(query) { /* ... */ },
  async find(finder, params) { /* ... */ },
  async findOne(finder, params) { /* ... */ },
  async action(key, action, params) { /* ... */ },
  async allAction(action, params) { /* ... */ },
  async facet(key, facet, params) { /* ... */ },
  async allFacet(facet, params) { /* ... */ },
};

// Create registry and library
const registry = createRegistry();
const userLibrary = createLibrary(registry, coordinate, userOperations, options);

// Use the library
const newUser = await userLibrary.operations.create({
  name: 'Alice',
  email: 'alice@example.com'
});
```

## Features

- **Type-safe operations** - Full TypeScript support with strict typing
- **Hooks system** - Pre/post create, update, and remove hooks
- **Validators** - Validate data before operations
- **Custom finders** - Define custom query methods
- **Actions** - Define business logic operations
- **Facets** - Compute derived views of data
- **Location hierarchies** - Support for hierarchical data organization

## Documentation

For full documentation, examples, and guides, visit the [documentation site](https://getfjell.com/lib.html).

## Examples

See the [examples](./examples) directory for usage patterns.

## License

Apache-2.0

