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
