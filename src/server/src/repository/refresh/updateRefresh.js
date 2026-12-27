const pool = require('../../db/pool')

const updateRefresh = async ({ id, token_hash }) => {
    const { rows } = await pool.query(
        `UPDATE refresh_tokens
         SET token_hash = $1
         WHERE id = $2
         RETURNING *`,
        [token_hash, id]
    )
    return rows[0]
}

module.exports = updateRefresh
