const selectLogs = require("../../repository/conveyor/selectLogs")
const selectState = require("../../repository/conveyor/selectState")
const { getState, setState } = require("../../shared/variables/stateCash")
const { ActivityLogDto } = require("../../DTOs/activityLogs.dto")
const { sendPower, sendMode, sendSleep, sendRamp, sendHole, sendManual } = require("../../MQTT/commands")

const ack = () => ({ ok: true, message: "command sending" })

const getActualState = async () => {
    const cached = getState()
    if (cached) return cached

    const actualState = await selectState()
    if (actualState) {
        setState(actualState)
    }

  return actualState
}

const getLogs = async () => {
    const logs = await selectLogs()
    return ActivityLogDto.fromRows(logs)
}

const powerService = (power) => {
    sendPower(power)
    return ack()
}

const controllMode = (mode) => {
    sendMode(mode)
    return ack()
}

const sleepService = (sleep) => {
    sendSleep(sleep)
    return ack()
}

const rampService = (seconds) => {
    const ms = Number(seconds) * 1000
    sendRamp(ms)
    return ack()
}

const holeService = (hole) => {
    sendHole(hole)
    return ack()
}

const manualService = (conveyors) => {
    sendManual(conveyors)
    return ack()
}

module.exports = {
    controllMode,
    getActualState,
    getLogs,
    holeService,
    manualService,
    powerService,
    sleepService,
    rampService,
}