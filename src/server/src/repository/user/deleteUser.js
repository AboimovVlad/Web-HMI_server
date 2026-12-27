const pool = require("../../db/pool")

const deleteUser = async (id) => {
    const { rows } = await pool.query(
        `DELETE FROM users
         WHERE id = $1
         RETURNING *`,
        [id]
    )
}

module.exports = deleteUser