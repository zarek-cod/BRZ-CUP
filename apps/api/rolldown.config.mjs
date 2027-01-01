import { defineConfig } from 'rolldown'

export default defineConfig([
  {
    input: 'src/index.ts',
    platform: 'neutral',
    output: { file: 'dist/index.js', format: 'esm' },
  },
  {
    input: 'src/infrastructure/node.ts',
    platform: 'node',
    output: { file: 'dist/node.js', format: 'esm' },
  },
])
