import { test, expect } from '@playwright/test';
import { execSync } from 'child_process';

test.only('verify CLI output', async () => {
  const output = execSync('echo Hello World').toString().trim();

  expect(output).toBe('Hello World');
});

