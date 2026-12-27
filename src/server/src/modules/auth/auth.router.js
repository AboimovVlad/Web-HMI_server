const router = require('express').Router()

const stub = (req, res) => res.send('В розробці');

router.post('login', stub)
router.post('logout', stub)

module.exports = {
    router
}