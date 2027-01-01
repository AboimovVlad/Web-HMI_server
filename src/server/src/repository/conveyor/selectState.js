const pool = require("../../db/pool")

const selectState = async () => {
    const { rows } = await pool.query(
      `SELECT * FROM controller_state`
    )
  
    return rows[0] ?? null
}

module.exports = selectState