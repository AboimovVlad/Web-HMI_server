const http = require('http')
const { Server } = require('socket.io')
const { createApp } = require('./app.js')
const { env } = require('./config/env.js')
const { sendState, sendAvailability, sendActivityLog } = require("../src/modules/conveyor/conveyor.controllers.ws.js")

async function start() {
  const app = await createApp()
  const server = http.createServer(app)

  const io = new Server(server, {
    cors: {
      origin: env.clientUrl,
      credentials: true,
    },
  })
  
  registerMqttRouter({
    onState: (payload) => sendState(payload, io),
    onAvailability: (status) => sendAvailability(status, io),
    onActivityLog: (entry) => sendActivityLog(entry, io),
  })
  

  server.listen(env.port, () => {
    console.log(`Server listening on http://localhost:${env.port}`)
  })

  async function shutdown(signal) {
    console.log(`Received ${signal}, shutting down...`)
    io.close()
    server.close(async () => {
      try {
        const mqttClient = getMqttClient()
        await mqttClient.endAsync()
      } catch {}
    
      try {
        await pool.end()
      } catch (err) {
        console.error('[DB] pool close error:', err.message)
      }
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
