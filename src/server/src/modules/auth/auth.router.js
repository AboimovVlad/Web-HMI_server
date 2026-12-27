const router = require('express').Router()
const validateEmail = require('./middlewares/validateEmail.middlewar')
const validatePassword = require('./middlewares/validatePassword.middleware')
const { handleLogin, handleLogout } = require('./auth.controller')

const stub = (req, res) => res.send('В розробці');

router.post('login',validateEmail, validatePassword,  handleLogin)
router.post('logout', handleLogout)

module.exports = {
    router
}