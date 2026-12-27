const pool = require('../../db/pool')

const insertRefresh = async (userId, device, refresh_hash) => {
    const { rows } = await pool.query(
        `INSERT INTO refresh_tokens (user_id, device_info, token_hash)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [userId, device, refresh_hash]
    )
    return rows[0]
}

module.exports = insertRefresh
