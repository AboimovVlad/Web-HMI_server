const pg = require('pg')
const { env } = require('../config/env')

const { Pool } = pg
const url = new URL(env.databaseUrl)

const pool = new Pool({
  host: url.hostname === 'localhost' ? '127.0.0.1' : url.hostname,
  port: Number(url.port || 5432),
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1),
})


module.exports = pool
