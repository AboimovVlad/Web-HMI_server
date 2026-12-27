const pool = require('../../db/pool')

const selectByToken = async (token_hash) => {
    const { rows } = await pool.query(
        `SELECT *
         FROM refresh_tokens
         WHERE token_hash = $1`,
        [token_hash]
    )

    return rows[0]
}

module.exports = selectByToken