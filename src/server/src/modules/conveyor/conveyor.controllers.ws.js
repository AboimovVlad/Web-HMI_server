const socketRouter = require("./conveyor.ws")
const insertState = require("../../repository/conveyor/insertState")
const insertLog = require("../../repository/conveyor/insertLog")

const StateDTO = require('../../DTOs/state.dto')
const { ActivityLogDto } = require("../../DTOs/activityLogs.dto")

const sendState = async (payload, io) => {
    const stateDTO = StateDTO.fromRow(payload)
    if (!stateDTO) return
  
    const { actualState } = socketRouter(io)
    actualState({
      actualState: { ...stateDTO },
    })
  
    try {
      await insertState(stateDTO)
    } catch (err) {
      console.error("[DB] insertState failed:", err.message)
    }
}
  
const sendActivityLog = async (payload, io) => {
    const logsDTO = ActivityLogDto.fromRow(payload)
    if (!logsDTO) return
  
    const { activityLogs } = socketRouter(io)
    activityLogs({
      log: { ...logsDTO },
    })
  
    try {
      await insertLog(logsDTO.status, logsDTO.message, logsDTO.createdAt)
    } catch (err) {
      console.error("[DB] insertLog failed:", err.message)
    }
}

const sendAvailability = (payload, io) => {
    const {pushAvailability} = socketRouter(io)
    pushAvailability(payload)
}

module.exports = {
    sendActivityLog,
    sendAvailability,
    sendState,
}