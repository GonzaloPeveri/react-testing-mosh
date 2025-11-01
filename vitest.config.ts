import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
    test: {
        environment: 'jsdom',
        setupFiles: './src/setupTests.ts',
        globals: 'true',
        cache: {
            dir: path.resolve(__dirname, '.vitest-cache'), // evita usar %TEMP%
        }
    },
});