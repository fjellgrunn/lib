# Connecting @fjell/lib

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Where it fits

Put application rules at the operation boundary so the same record has consistent behavior in two callers. Keep business invariants in the application. A side effect needs an explicit retry policy and its own durability.

The [example](usage.md) makes one point observable. The same key is in progress in one operation context and absent in the other. Each request owns its traversal markers. The first clears its marker on exit. An operation context tracks work inside one request. It provides neither cross-process coordination nor a transaction.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/registry](https://getfjell.com/registry.html?language=typescript) | Register an authorized reader for each independently resolved kind. |
| [@fjell/lib-fs](https://getfjell.com/lib-fs.html?language=typescript) | Replace an in-memory test double with a temporary directory to check the duplicate-create boundary. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/lib/blob/cb6a7859b0146862c32c0b1639798c24035e8fd5/package.json) are listed below.

[@fjell/core](https://getfjell.com/core.html?language=typescript), [@fjell/logging](https://getfjell.com/logging.html?language=typescript), [@fjell/registry](https://getfjell.com/registry.html?language=typescript), [@fjell/types](https://getfjell.com/types.html?language=typescript), [@fjell/validation](https://getfjell.com/validation.html?language=typescript).

## Try the boundary in your application

Replay a create. Check that the original survives and a notification is issued at most once.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-create) or [run the focused checks](playbooks.md).
