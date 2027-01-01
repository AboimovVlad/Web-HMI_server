const ApiRouter = require('express').Router()
const authRouter = require('../modules/auth/auth.router')
const userRouter = require('../modules/user/user.router')
const conveyorRouter = require('../modules/conveyor/conveyor.router')

ApiRouter.use('/auth', authRouter)
ApiRouter.use('/user', userRouter)
ApiRouter.use('/conveyor', conveyorRouter)

module.exports = ApiRouter