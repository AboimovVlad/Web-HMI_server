const authRouter = require('express').Router()
const validateEmail = require('./middlewares/validateEmail.middleware')
const validatePassword = require('./middlewares/validatePassword.middleware')
const validateRefresh = require('./middlewares/validateRefresh.middleware')
const { handleLogin, handleLogout, handleRefresh } = require('./auth.controller')

const stub = (req, res) => res.send('В розробці');

authRouter.post('/login',validateEmail, validatePassword,  handleLogin)
authRouter.post('/logout', handleLogout)
authRouter.post('/refresh', validateRefresh, handleRefresh)

module.exports = authRouter