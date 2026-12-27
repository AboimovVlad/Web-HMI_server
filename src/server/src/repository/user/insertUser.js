const pool = require("../../db/pool")

const insertUser = async (email, user_name, password_hash, role) => {
    const { rows } = await pool.query(
        `INSERT INTO users (email, user_name, password_hash, role)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [email, user_name, password_hash, role]
    )

    return rows[0]
}

module.exports = insertUser