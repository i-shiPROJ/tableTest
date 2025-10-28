import { fileURLToPath, URL } from 'node:url';
;
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import Components from 'unplugin-vue-components/vite';
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    //авто импорт
    Components({
      // Ищем компоненты в любых папках ui внутри features
      globs: ['src/features/**/ui/**/*.{vue,ts}'],
      extensions: ['vue'],
      deep: true,
      dts: 'src/types/components.d.ts',
      include: [/\.vue$/, /\.vue\?vue/],
      //грузим компоненты ui библиотеки nui
      resolvers: [NaiveUiResolver()],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
})