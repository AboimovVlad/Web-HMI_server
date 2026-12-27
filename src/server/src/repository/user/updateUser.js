const pool = require('../../db/pool')

const updateUser = async (id, userName, role) => {
    const { rows } = await pool.query(
        `UPDATE users
         SET user_name = $2, role = $3
         WHERE id = $1
         RETURNING *`,
        [id, userName, role]
    )
    return rows[0]
}

module.exports = updateUser