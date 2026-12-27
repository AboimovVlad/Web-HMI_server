const pool = require('../../db/pool')

const deleteRefresh = async (token_hash) => {
    const { rows } = await pool.query(
        `DELETE FROM refresh_tokens
         WHERE token_hash = $1
         RETURNING *`,
        [token_hash]
    )

    return rows[0]
}

module.exports = deleteRefresh