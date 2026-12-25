# Domain library in TypeScript · @fjell/lib 5.0.4

A business rule shared by several adapters belongs at the operation boundary. Make its ordering and failure behavior observable.

## Check the fit

A pure projection over an already authorized record can stay a function.

A post-write failure can occur after persistence. Decide how the caller reconciles that state before attempting another mutation.

## Locate the implementation

Look in the exact installed package directory selected by the consumer's lockfile. Multiple copies can coexist. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/lib/tree/cb6a7859b0146862c32c0b1639798c24035e8fd5). Use the matching guide as an external reference.

Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

## Start with the public surface

`createOperationContext`, `contextManager`

Use a fresh operation context for each request and run concurrent test promises. Inspect each in-progress set before marking the operation complete. Add a separate check for policy around the storage call.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Put a policy on a write. Use one permitted amount change and one request outside the writable scope. Count calls below the policy.

Keep application policy separate from what a library demonstrates. The permitted request reaches storage once and the result has the original full address. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed @fjell/lib manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Put a policy on a write. Use one permitted amount change and one request outside the writable scope. Count calls below the policy. First propose a failing check. Deny an otherwise well-formed request. No write or success notification may escape. Overlap requests for A and B to expose shared context. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Report ordering, storage-call counts and the authoritative value after each attempt.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)
