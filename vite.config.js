import { existsSync, readdirSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export function discoverPageInputs() {
  const inputs = { archive: 'index.html' };
  const subjectsDirectory = 'subjects';

  if (!existsSync(subjectsDirectory)) return inputs;

  for (const entry of readdirSync(subjectsDirectory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const page = `${subjectsDirectory}/${entry.name}/index.html`;
    if (existsSync(page)) inputs[`subject_${entry.name}`] = page;
  }

  return inputs;
}

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: discoverPageInputs()
    }
  }
});
