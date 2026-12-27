const pg = require('pg')
const { env } = require('../config/env')

const { Pool } = pg

const pool = new Pool({
    connectionString: env.databaseUrl,
})

pool.on('error', (err) => {
    console.error('Unexpected PostgreSQL pool error:', err)
})

module.exports = pool