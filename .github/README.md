# @fjell/lib

Combines storage operations with application validation, hooks and operation context. Use the same rules when more than one service or route reads and writes an Item.

[npm 5.0.4](https://www.npmjs.com/package/@fjell/lib/v/5.0.4) · [Release source](https://github.com/fjellgrunn/lib/tree/cf468d794f49b43937f4757510bfb66f3920a7d0) · [Manifest](https://github.com/fjellgrunn/lib/blob/cf468d794f49b43937f4757510bfb66f3920a7d0/package.json)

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

## Define read and write operations

An update may permit changes to a category while preserving the original amount. Apply that rule to the authoritative Item. If the rule depends on a previous read, check the write condition in storage.

| API | Use |
| --- | --- |
| `createLibrary`, `createLibraryFactory` | Construct an operation library with the implementation and options for a record type. |
| `createOperationContext` | Track in-progress keys while evaluating related operations. Clear each key on success or failure. |

A validation hook can reject an invalid change. Concurrent writes still need a transaction or a conditional operation in the adapter.

## Application checks

Submit a permitted category change and a forbidden amount change. Inspect the stored record after each request. Verify that a competing update cannot silently overwrite a more recent change.

## Documentation

[API reference](https://getfjell.com/lib.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-lib) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-lib) · [Tests](https://getfjell.com/lib.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/lib/blob/working/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-lib) · [Agent guide](https://getfjell.com/agents.html#guide-lib)
