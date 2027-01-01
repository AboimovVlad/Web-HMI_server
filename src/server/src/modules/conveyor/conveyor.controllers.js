const {controllMode, getLogs, getActualState, holeService, manualService, powerService, rampService, sleepService} = require('./conveyor.service')

const handlePower = async (req, res, next) => {
    try {
        const { power } = req.validatedData
        const result = powerService(power)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handleMode = async (req, res, next) => {
    try {
        const { mode } = req.validatedData
        const result = controllMode(mode)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handelSleep = async (req, res, next) => {
    try {
        const { sleep } = req.validatedData
        const result = sleepService(sleep)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handleRamp = async (req, res, next) => {
    try {
        const { ramp } = req.validatedData
        const result = rampService(ramp)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handleHole = async (req, res, next) => {
    try {
        const { hole } = req.validatedData
        const result = holeService(hole)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handleManual = async (req, res, next) => {
    try {
        const { conveyors } = req.validatedData
        const result = manualService(conveyors)
        res.status(200).json({
            result
        })
    } catch (err) {
        next(err)
    }
}

const handleState = async (req, res, next) => {
    try {
        const actualState = getActualState()
        res.status(200).json({
            actualState
        })
    } catch (err) {
        next(err)
    }
}

const handleLogs = async (req, res, next) => {
    try {
        const logs = getLogs()
        res.status(200).json({
            logs
        })
    } catch (err) {
        next(err)
    }
}

module.exports = {
    handleLogs,
    handleManual,
    handlePower,
    handleState,
    handelSleep,
    handleHole,
    handleMode,
    handleRamp,
}