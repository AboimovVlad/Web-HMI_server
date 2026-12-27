const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const { env } = require('./config/env.js')
const router = require('./routes/index.router.js')
const cookieParser = require('cookie-parser')

async function createApp() {
  const app = express()

  if (env.isProd) {
    app.set('trust proxy', 1)
  }

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          connectSrc: ["'self'", env.clientUrl, 'ws:', 'wss:'],
        },
      },
    })
  )

  app.use(
    cors({
      origin: env.clientUrl,
      credentials: true,
    })
  )
  app.use(cookieParser())
  app.use(express.json({ limit: '100kb' }))
  
  app.use(router)

  app.use((err, _req, res, _next) => {
    console.error('Unhandled error:', err)
    res.status(err.status || 500).json({
      message: env.isProd ? 'Internal server error' : err.message,
    })
  })

  return app
}

module.exports = { createApp }
