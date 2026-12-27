const pool = require("../../db/pool")

const selectUsers = async () => {
    const { rows } = await pool.query(
        `SELECT id, email, user_name, role
         FROM users
         ORDER BY id ASC`
    )

    return rows
}

module.exports = selectUsers