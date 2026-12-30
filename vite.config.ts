import { readFile } from 'node:fs/promises'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { defineConfig, type Plugin } from 'vite'

const staticPage: Plugin = {
  name: 'static-page',
  enforce: 'post',
  transformIndexHtml() {
    const attrs = { type: 'module', src: '/src/browser/development.tsx' }
    return [{ tag: 'script', attrs, injectTo: 'body' }]
  },
  async generateBundle(_, bundle) {
    const css = Object.keys(bundle).find((file) => file.endsWith('.css'))
    const main = bundle['main.js']
    const browser = bundle['production.js']
    if (!css || main?.type !== 'chunk' || browser?.type !== 'chunk') {
      throw new Error('Missing stylesheet, page, or browser script')
    }

    const mainUrl = `data:text/javascript;base64,${Buffer.from(main.code).toString('base64')}`
    const { Page } = await import(mainUrl)
    const page = renderToStaticMarkup(createElement(Page))
    const script = renderToStaticMarkup(createElement('script', { type: 'module' }, browser.code))
    const template = await readFile('index.html', 'utf8')
    const html = template
      .replace('</head>', `  <link rel="stylesheet" href="/${css}" />\n  </head>`)
      .replace('</body>', () => `\n    ${page}\n    ${script}\n  </body>`)

    this.emitFile({ type: 'asset', fileName: 'index.html', source: html })
    delete bundle[main.fileName]
    delete bundle[browser.fileName]
  },
}

export default defineConfig(({ command }) => ({
  plugins: [react(), staticPage],
  css: {
    modules: {
      generateScopedName: command === 'build' ? '_[hash:base64:5]' : undefined,
    },
  },
  build: {
    ssr: true,
    emitAssets: true,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    cssTarget: ['chrome88', 'firefox89', 'safari14.1'],
    minify: true,
    rolldownOptions: {
      input: ['src/main.tsx', 'src/browser/production.ts'],
      // Node needs absolute URLs for imports from a data URL.
      output: { paths: (id) => import.meta.resolve(id) },
    },
  },
}))
