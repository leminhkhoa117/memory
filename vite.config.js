import { readFile } from 'node:fs/promises'
import { build, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const offlineFile = 'so-ky-niem.html'

// Vite library mode embeds images, video, fonts and audio as data URLs.
// Keep the offline reader separate so visiting the game never downloads it.
async function offlineBook() {
  const [bundle] = await build({
    configFile: false,
    publicDir: false,
    logLevel: 'error',
    plugins: [react()],
    // The dev server also generates a standalone production reader.
    oxc: { jsx: { development: false } },
    define: {
      'import.meta.env.OFFLINE_BOOK': 'true',
      'process.env.NODE_ENV': '"production"',
    },
    build: {
      write: false,
      lib: { entry: 'src/offline.jsx', formats: ['es'], fileName: 'reader' },
      rolldownOptions: { output: { codeSplitting: false } },
    },
  })
  const js = bundle.output.find(item => item.type === 'chunk').code
  const css = bundle.output.find(item => item.fileName.endsWith('.css')).source
  const icon = await readFile('public/favicon.png', 'base64')
  return `<!doctype html><html lang="vi"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="icon" type="image/png" sizes="32x32" href="data:image/png;base64,${icon}">
    <title>Gửi người đẹp</title><style>${css}</style></head>
    <body><div id="root"></div><script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`
}

function offlinePlugin() {
  return {
    name: 'offline-book',
    async generateBundle() {
      this.emitFile({ type: 'asset', fileName: offlineFile, source: await offlineBook() })
    },
    configureServer(server) {
      server.middlewares.use(`${server.config.base}${offlineFile}`, async (req, res, next) => {
        try {
          const html = await offlineBook()
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.setHeader('Content-Disposition', `attachment; filename="${offlineFile}"`)
          res.end(html)
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), offlinePlugin()],
  base: '/memory/',
})
