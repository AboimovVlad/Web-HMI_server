const pool = require('../../db/pool')

const selectUserById = async (id) => {
    const { rows } = await pool.query(
        `SELECT *
         FROM users
         WHERE id = $1`,
        [id]
    )

    return rows[0]
}

module.exports = selectUserById