const pool = require('../../db/pool')

const selectRefreshByIdDevice = async (userId, device) => {
    const { rows } = await pool.query(
        `SELECT *
         FROM refresh_tokens
         WHERE user_id = $1 AND device_info = $2`,
        [userId, device]
    )

    return rows[0]
}

module.exports = selectRefreshByIdDevice