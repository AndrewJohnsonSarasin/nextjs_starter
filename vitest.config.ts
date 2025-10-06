import { defineConfig } from 'vitest/config';
import path from 'node:path';

export default defineConfig({
    test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: ['./vitest.setup.ts'],
        include: ['src/__tests__/**/*.test.{ts,tsx}'],
        coverage: {
            reporter: ['text', 'json', 'lcov'],
            reportsDirectory: 'coverage',
            lines: 90,
            functions: 90,
            branches: 85,
            statements: 90,
        },
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
});
