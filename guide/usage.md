# What if two requests expand player zero together?

[@fjell/lib@5.0.3](https://www.npmjs.com/package/@fjell/lib/v/5.0.3) · [source v5.0.3](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5) · [field guide](https://getfjell.com/lib.html?language=typescript)

The same key is in progress in one operation context and absent in the other. Each request owns its traversal markers. The first clears its marker on exit.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe lib
npm ci
npm test
node scripts/run.mjs --json lib
~~~

Look for this observation in the JSON result.

> Two overlapping requests tracked player 0 independently.

An operation context tracks work inside one request. It provides neither cross-process coordination nor a transaction.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-lib",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/lib": "5.0.3"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [lib.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/lib.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import { contextManager, createOperationContext } from "@fjell/lib";

const key = { kt: "player", pk: 0 };
const one = createOperationContext();
const two = createOperationContext();

await Promise.all([
  contextManager.withContext(one, async () => {
    one.markInProgress(key);
    try {
      await Promise.resolve();
      assert.equal(contextManager.getCurrentContext(), one);
      assert.ok(one.isInProgress(key));
    } finally {
      one.markComplete(key);
    }
  }),
  contextManager.withContext(two, async () => {
    assert.equal(contextManager.getCurrentContext(), two);
    assert.ok(one.isInProgress(key));
    assert.equal(two.isInProgress(key), false);
  }),
]);
assert.equal(one.isInProgress(key), false);
assert.equal(contextManager.getCurrentContext(), undefined);
console.log("Two overlapping requests tracked player 0 independently.");
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc lib.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc lib.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/lib.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
