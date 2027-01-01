const pool = require("../../db/pool")

const selectLogs = async () => {
    const { rows } = await pool.query(
        `SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT 50`,
    )

    return rows
}

module.exports = selectLogs