import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
//
// No FormatJS bundler plugin is needed: message extraction and compilation are
// done by @formatjs/cli (the "i18n:*" scripts in package.json), and messages
// carry explicit IDs in the source. @vitejs/plugin-react v6 transforms JSX with
// oxc and no longer exposes a Babel hook, so there is nothing to configure here.
export default defineConfig({
  plugins: [react()],
})
