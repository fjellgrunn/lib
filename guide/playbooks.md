# @fjell/lib playbook

[@fjell/lib@5.0.3](https://www.npmjs.com/package/@fjell/lib/v/5.0.3) · [source v5.0.3](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5) · [field guide](https://getfjell.com/lib.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## 1. Decide before adding a dependency

Put application rules at the operation boundary so the same record has consistent behavior in two callers. Use a direct repository call if it has one reader, no shared hooks and no nested traversal.

Read the [decision record](https://getfjell.com/agents/lib.json) or run `node src/cli.mjs explain lib typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json lib` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

An operation context tracks work inside one request. It provides neither cross-process coordination nor a transaction.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `cb6a7859b0146862c32c0b1639798c24035e8fd5`.

~~~sh
git clone --depth 1 --branch v5.0.3 https://github.com/fjellgrunn/lib.git inspect-lib
cd inspect-lib
test "$(git rev-parse HEAD)" = "cb6a7859b0146862c32c0b1639798c24035e8fd5" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/ops/create.test.ts tests/validation/location-key-validation.test.ts
~~~

This focused run passed **31 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/ops/create.test.ts](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/ops/create.test.ts)
- [tests/validation/location-key-validation.test.ts](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/validation/location-key-validation.test.ts)

## 4. Extend the exercise

Introduce a cycle from player to appearance and back. Interrupt the inner lookup. Verify the outer request unwinds and a retry in a fresh context can read the player.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
