const checkAdmin = require('../../shared/middlewares/checkRole.middleware');
const checkAuth = require('./middleware/checkAuth.middleware');
const validateUsername = require('./middleware/validateUsername.middlevare');
const { handleCreate, handleGetAll, handleUpdate, handleDelete } = require('./user.controller');

const userRouter = require('express').Router()

const stub = (req, res) => res.send('В розробці');

userRouter.post('/create/:username/:role', checkAuth, checkAdmin, validateUsername, handleCreate)
userRouter.get('/all', checkAuth, checkAdmin, handleGetAll)
userRouter.patch('/update/:id/:username/:role', checkAuth, checkAdmin, validateUsername, handleUpdate)
userRouter.delete('/delete/:id', checkAuth, checkAdmin, handleDelete)

module.exports = userRouter