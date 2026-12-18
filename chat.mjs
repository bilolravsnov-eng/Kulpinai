import { loadEnv } from 'vite'
import { readFileSync } from 'node:fs'
export function chatPlugin() {
  let settings
  function configure(server) {
    server.middlewares.use('/api/assistant', async (req, res) => {
      const send = (status, data) => {
        res.writeHead(status, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify(data))
      }
      if (
        !settings ||
        req.method !== 'POST' ||
        !req.headers['content-type']?.startsWith('application/json')
      )
        return send(404, {})
      if (
        req.headers.origin &&
        !["http://", "https://"].some(scheme => req.headers.origin === scheme + req.headers.host)
      )
        return send(403, {})
      try {
        let body = ''
        for await (const chunk of req) {
          body += chunk
          if (body.length > 4096) return send(413, {})
        }
        const { question, language } = JSON.parse(body)
        if (
          typeof question !== 'string' ||
          question.length > 400 ||
          !['uz', 'ru', 'en'].includes(language)
        )
          return send(400, {})
        const { products } = JSON.parse(readFileSync('db.json', 'utf8'))
        const catalog = products.map((p) => [
          p.name[language],
          p.price,
          p.unit,
          p.stock,
        ])
        const response = await fetch(settings.url, {
          method: 'POST',
          signal: AbortSignal.timeout(15000),
          headers: {
            Authorization: 'Bearer ' + settings.key,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: settings.model,
            max_tokens: 350,
            messages: [
              {
                role: 'system',
                content:
                  'Answer briefly in ' +
                  language +
                  ' for STRAWBERRY UZ. Only answer strawberry and store questions. Never request personal or payment data, invent store facts or claim actions. Demo only. Catalog [name, UZS, unit, available]: ' +
                  JSON.stringify(catalog),
              },
              { role: 'user', content: question },
            ],
          }),
        })
        const reply = (await response.json()).choices?.[0]?.message?.content
        if (typeof reply !== 'string') return send(502, {})
        send(200, { reply })
      } catch {
        send(502, {})
      }
    })
  }
  return {
    name: 'shop-chat',
    config(_, env) {
      const {
        CHAT_URL: url,
        CHAT_KEY: key,
        CHAT_MODEL: model,
      } = loadEnv(env.mode, process.cwd(), 'CHAT_')
      settings = url && model && key ? { url, key, model } : null
      return { define: { __CHAT_ENABLED__: JSON.stringify(Boolean(settings)) } }
    },
    configureServer: configure,
    configurePreviewServer: configure,
  }
}
