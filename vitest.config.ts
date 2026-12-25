import { defineConfig } from 'vitest/config'
export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    restoreMocks: true,
    coverage: {
      include: [
        'main.jsx',
        'utils.tsx',
        'hooks/**/*.ts',
        'components/**/index.tsx',
      ],
      thresholds: {
        perFile: true,
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
        'utils.tsx': { 100: true },
      },
    },
  },
})
