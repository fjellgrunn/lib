import { access, readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
for (const [subpath, targets] of Object.entries(pkg.exports)) {
  for (const [condition, target] of Object.entries(targets)) {
    await access(new URL(`../${target}`, import.meta.url)).catch(() => {
      throw new Error(`Missing ${subpath} ${condition} target: ${target}`);
    });
  }
}
const root = await import('../dist/index.js');
const processing = await import('../dist/processing/index.js');
assert.strictEqual(root.contextManager, processing.contextManager,
  'Root and processing exports must share the contextManager singleton');
console.log('Package export targets and shared singleton verified');
