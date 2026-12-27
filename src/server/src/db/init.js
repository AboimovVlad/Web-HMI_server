const fs = require('node:fs').promises
const path = require('node:path')
const { fileURLToPath } = require('node:url')
const { pool } = require('./pool')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const schemaPath = path.resolve(__dirname, '../../db/schema.sql')

async function initDb() {
    const sql = await fs.readFile(schemaPath, 'utf8')
    await pool.query(sql)
    console.log('PostgreSQL schema applied successfully!')
}

initDb().catch((err) => {
    console.error('Failed to initialize PostgreSQL schema:', err);
    process.exitCode = 1;
}).finally(async () => {
    await pool.end()
})