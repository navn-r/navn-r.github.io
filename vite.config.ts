import { readFile } from 'node:fs/promises'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig, type Plugin } from 'vite'

const staticPage: Plugin = {
  name: 'static-page',
  enforce: 'post',
  transformIndexHtml() {
    return [{ tag: 'script', attrs: { type: 'module', src: '/src/main.tsx' }, injectTo: 'body' }]
  },
  async generateBundle(_, bundle) {
    const css = Object.keys(bundle).find((file) => file.endsWith('.css'))
    const app = bundle['App.js']
    const browser = bundle['browser.js']
    if (!css || app?.type !== 'chunk' || browser?.type !== 'chunk') {
      throw new Error('Missing stylesheet, page, or browser script')
    }

    const appUrl = `data:text/javascript;base64,${Buffer.from(app.code).toString('base64')}`
    const { App } = await import(appUrl)
    const page = renderToStaticMarkup(createElement(App))
    const script = renderToStaticMarkup(createElement('script', { type: 'module' }, browser.code))
    const template = await readFile('index.html', 'utf8')
    const html = template
      .replace('</head>', `  <link rel="stylesheet" href="/${css}" />\n  </head>`)
      .replace('</body>', () => `\n    ${page}\n    ${script}\n  </body>`)

    this.emitFile({ type: 'asset', fileName: 'index.html', source: html })
    delete bundle[app.fileName]
    delete bundle[browser.fileName]
  },
}

export default defineConfig({
  plugins: [react(), staticPage],
  build: {
    ssr: true,
    emitAssets: true,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    cssMinify: true,
    minify: true,
    rolldownOptions: {
      input: ['src/App.tsx', 'src/browser.ts'],
      // Node needs absolute URLs for imports from a data URL.
      output: { paths: (id) => import.meta.resolve(id) },
    },
  },
})
