import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import * as matchers from '@testing-library/jest-dom/matchers';
import '@testing-library/jest-dom/vitest';

// Limpia el DOM después de cada test
afterEach(() => {
    cleanup();
});

// Extiende los matchers de jest-dom para Vitest
expect.extend(matchers);