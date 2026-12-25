# Using @fjell/lib 5.0.4 with an agent

A business rule shared by several adapters belongs at the operation boundary. Make its ordering and failure behavior observable.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `createOperationContext`, `contextManager`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Use a fresh operation context for each request and run concurrent test promises. Inspect each in-progress set before marking the operation complete. Add a separate check for policy around the storage call.

**Skip it when appropriate.** A pure projection over an already authorized record can stay a function.

**First test.** Deny an otherwise well-formed request. No write or success notification may escape. Overlap requests for A and B to expose shared context.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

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
