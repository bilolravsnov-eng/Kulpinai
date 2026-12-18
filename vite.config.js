import { chatPlugin } from './chat.mjs'
import { readFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
const alias = {}
function fallback(names, file) {
  try {
    names.forEach((name) => import.meta.resolve(name))
  } catch {
    for (const name of names)
      alias[name] = fileURLToPath(new URL('./src/' + file, import.meta.url))
  }
}
fallback(['i18next', 'react-i18next'], 'offlineLanguage.js')
fallback(['react-hot-toast'], 'notice.js')
export default defineConfig({
  plugins: [
    chatPlugin(),
    react(),
    tailwind(),
    {
      name: 'demo-catalog',
      resolveId(id) {
        if (id === 'virtual:catalog') return '\0virtual:catalog'
      },
      load(id) {
        if (id === '\0virtual:catalog') {
          const { products } = JSON.parse(
            readFileSync(new URL('./db.json', import.meta.url), 'utf8')
          )
          return 'export default ' + JSON.stringify(products)
        }
      },
    },
  ],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'motion',
              test: /node_modules\/(framer-motion|motion-dom|motion-utils)/,
            },
          ],
        },
      },
    },
  },
  resolve: { alias },
})
