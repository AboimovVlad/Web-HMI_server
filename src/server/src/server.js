const http = require('http')
const { createApp } = require('./app.js')
const { env } = require('./config/env.js')

async function start() {
  const app = createApp()
  const server = http.createServer(app)

  // Коли дійдеш до сокетів: const io = new Server(server, { ... })
  // Коли дійдеш до брокера: const mqttClient = ...

  server.listen(env.port, () => {
    console.log(`Server listening on http://localhost:${env.port}`)
  })

  async function shutdown(signal) {
    console.log(`Received ${signal}, shutting down...`)
    server.close(async () => {
      // тут пізніше закриєш pgPool та mqttClient
      process.exit(0)
    })
  }

  process.on('SIGINT', () => shutdown('SIGINT'))
  process.on('SIGTERM', () => shutdown('SIGTERM'))
}

start().catch((err) => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
