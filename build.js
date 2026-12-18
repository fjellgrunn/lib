import buildLibrary from '@fjell/common-config/esbuild/library';

// Build JS only - custom type generation handled by separate tsc command
buildLibrary({
  entryPoints: ['src/index.ts', 'src/processing/index.ts'],
  outdir: 'dist',
  splitting: true,
  generateTypes: false // Disable auto type generation
});
