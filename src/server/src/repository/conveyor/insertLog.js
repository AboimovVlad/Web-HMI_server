const pool = require("../../db/pool")

const insertLog = async (status, message, createAt) => {
    const { rows } = pool.query(
        `INSERT INTO activity_logs (status, message, create_at)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [status, message, createAt]
    )

    return rows[0]
}

module.exports = insertLog