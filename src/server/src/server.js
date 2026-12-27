const http = require('http')
const { Server } = require('socket.io')
const { createApp } = require('./app.js')
const { env } = require('./config/env.js')

async function start() {
  const app = await createApp()
  const server = http.createServer(app)

  const io = new Server(server, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  })

  // тут пізніше підключиш MQTT та емітер подій для io

  server.listen(env.port, () => {
    console.log(`Server listening on http://localhost:${env.port}`)
  })

  async function shutdown(signal) {
    console.log(`Received ${signal}, shutting down...`)
    io.close()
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
