# Source map · @fjell/lib 5.0.4

Resolve `@fjell/lib` in the consuming workspace. Check the exact export map, declarations and ESM entry point before generating an import.

## Start here

- [`createOperationContext`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/src/processing/OperationContext.ts#L82) · declaration
- [`contextManager`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/src/processing/OperationContext.ts#L165) · declaration

Use a fresh operation context for each request and run concurrent test promises. Inspect each in-progress set before marking the operation complete. Add a separate check for policy around the storage call.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`OperationContext`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L10)
- [`serializeKey`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L11)
- [`should serialize a PriKey`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L12)
- [`should serialize a ComKey`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L17)
- [`should throw an error for unsupported key types`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L29)
- [`createOperationContext`](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts#L35)

The [reference file](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/tests/processing/OperationContext.test.ts) comes from `cb6a7859b0146862c32c0b1639798c24035e8fd5`. Its SHA-256 is `dafb017b35f2ba4d2a036f8c74e819e8bc89b15dd91e81d3ce07e3053f4e0906`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Deny an otherwise well-formed request. No write or success notification may escape. Overlap requests for A and B to expose shared context.

[Run the source checks](verify.md) · [Plan an integration](use.md)
