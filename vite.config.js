import { defineConfig } from 'vite';

export default defineConfig({
    // Relative paths work at both a GitHub Pages repository path and a domain root.
    base: './',
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
});
