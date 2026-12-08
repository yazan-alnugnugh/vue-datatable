import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue2';
import { defineConfig } from 'vite';

export default defineConfig({
    base: './',
    plugins: [vue()],
    resolve: {
        alias: [
            { find: /^vue$/, replacement: fileURLToPath(import.meta.resolve('vue/dist/vue.runtime.esm.js')) },
            { find: /^axios$/, replacement: fileURLToPath(import.meta.resolve('axios')) },
        ],
    },
});
