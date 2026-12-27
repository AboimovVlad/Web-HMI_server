const ApiRouter = require('express').Router()
const authRouter = require('../modules/auth/auth.router')
const userRouter = require('../modules/user/user.router')

ApiRouter.use('/auth', authRouter)
ApiRouter.use('/user', userRouter)

module.exports = ApiRouter