const pool = require('../../db/pool')

const selectUserByEmail = async (email) => {
    const { rows } = await pool.query(
        `SELECT *
         FROM users
         WHERE email = $1`,
        [email]
    )

    return rows[0]
}

module.exports = selectUserByEmail