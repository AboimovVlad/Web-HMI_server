const checkAuth = require('../../shared/middlewares/checkAuth.middleware');
const checkAdmin = require('../../shared/middlewares/checkRole.middleware');
const { handlePower, handleMode, handelSleep, handleRamp, handleHole, handleManual, handleState, handleLogs } = require('./conveyor.controllers');

const conveyorRouter = require('express').Router()

const stub = (req, res) => res.send('В розробці');

conveyorRouter.use(checkAuth)

conveyorRouter.post('/power', handlePower) 
conveyorRouter.post('/mode', checkAdmin, handleMode) //  check role
conveyorRouter.post('/sleep', handelSleep)
conveyorRouter.post('/ramp', handleRamp)
conveyorRouter.post('/hole', checkAdmin, handleHole) // check role
conveyorRouter.post('/manualConveyor', checkAdmin, handleManual) // check role
conveyorRouter.get('/actualState', handleState)
conveyorRouter.get('/logs', handleLogs)

module.exports = conveyorRouter