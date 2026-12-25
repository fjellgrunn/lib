# Working on @fjell/lib

[@fjell/lib@5.0.3](https://www.npmjs.com/package/@fjell/lib/v/5.0.3) · [source v5.0.3](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5) · [field guide](https://getfjell.com/lib.html?language=typescript)

Put application rules at the operation boundary so the same record has consistent behavior in two callers.

**When to skip it.** Use a direct repository call if it has one reader, no shared hooks and no nested traversal.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). What if two requests expand player zero together? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Keep business invariants in the application. A side effect needs an explicit retry policy and its own durability.

## Evidence for the change

Replay a create. Check that the original survives and a notification is issued at most once.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/lib.json), label the result as a proposal.
