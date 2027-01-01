const pool = require('../../db/pool')

const insertState = async (state) => {
    const { rows } = await pool.query(
        `INSERT INTO controller_state (controller_id, control_mode, sleep_enabled, ramp_duration_ms, last_payload)
         VALUES ($1, $2, $3, $4, $5::jsonb)
         ON CONFLICT (controller_id) DO UPDATE
         SET control_mode = COALESCE($2, controller_state.control_mode),
             sleep_enabled = COALESCE($3, controller_state.sleep_enabled),
             ramp_duration_ms = COALESCE($4, controller_state.ramp_duration_ms),
             last_payload = COALESCE($5::jsonb, controller_state.last_payload),
             updated_at = NOW()
         RETURNING *;`,
        [
            state.controllerId,
            state.controlMode ?? null,
            state.sleepEnabled ?? null,
            state.rampDurationMs ?? null,
            state.lastPayload !== undefined ? JSON.stringify(lastPayload) : null,
        ]
    )

    return rows[0]
}

module.exports = insertState