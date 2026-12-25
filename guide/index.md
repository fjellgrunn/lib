# @fjell/lib in a team roster

[@fjell/lib@5.0.3](https://www.npmjs.com/package/@fjell/lib/v/5.0.3) · [source v5.0.3](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5) · [field guide](https://getfjell.com/lib.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## What if two requests expand player zero together?

The same key is in progress in one operation context and absent in the other. Each request owns its traversal markers. The first clears its marker on exit.

| Decision | Criterion |
| --- | --- |
| Choose this library | Put application rules at the operation boundary so the same record has consistent behavior in two callers. |
| Keep it simpler | Use a direct repository call if it has one reader, no shared hooks and no nested traversal. |
| Responsibility of the caller | Keep business invariants in the application. A side effect needs an explicit retry policy and its own durability. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — Two overlapping requests tracked player 0 independently.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-create) · Is it safe to repeat a create?

[Decision data](https://getfjell.com/agents/lib.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
