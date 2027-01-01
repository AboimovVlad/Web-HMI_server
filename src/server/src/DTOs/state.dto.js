// dto/ControllerStateDto.js
class ControllerStateDto {
    constructor(row) {
      this.controllerId = row.controller_id
      this.controlMode = row.control_mode
      this.sleepEnabled = Boolean(row.sleep_enabled)
      this.rampDurationMs = Number(row.ramp_duration_ms)
      this.lastPayload = row.last_payload ?? {}
      this.updatedAt =
        row.updated_at instanceof Date
          ? row.updated_at.toISOString()
          : row.updated_at
    }
  
    static fromRow(row) {
      if (!row) return null
      return new ControllerStateDto(row)
    }
  }
  
  module.exports = ControllerStateDto  