import { Readable } from 'node:stream'
import process from 'node:process'
import { loadEnv } from 'vite'

export default function localSubmissions() {
  const register = server => {
    const env = loadEnv(server.config.mode, server.config.envDir, ['SMTP_', 'ENGAGEMENT_GUIDE_PDF_URL'])
    for (const [name, value] of Object.entries(env)) process.env[name] ??= value

    server.middlewares.use(async (req, res, next) => {
      if (req.url?.split('?')[0] !== '/api/submissions') return next()

      try {
        const { default: handler } = await import('../api/submissions.js')
        const protocol = req.socket.encrypted ? 'https' : 'http'
        const url = new URL(req.url, `${protocol}://${req.headers.host}`)
        const body = req.method === 'POST' ? { body: Readable.toWeb(req), duplex: 'half' } : {}
        const result = await handler.fetch(new Request(url, { method: req.method, headers: req.headers, ...body }))
        res.writeHead(result.status, Object.fromEntries(result.headers))
        res.end(Buffer.from(await result.arrayBuffer()))
      } catch (error) {
        next(error)
      }
    })
  }

  return {
    name: 'local-submissions',
    configureServer: register,
    configurePreviewServer: register,
  }
}
