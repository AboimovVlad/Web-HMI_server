const checkAdmin = require('../../shared/middlewares/checkRole.middleware');
const checkAuth = require('../../shared/middlewares/checkAuth.middleware');
const validateUsername = require('./middleware/validateUsername.middlevare');
const { handleCreate, handleGetAll, handleUpdate, handleDelete } = require('./user.controller');

const userRouter = require('express').Router()

const stub = (req, res) => res.send('В розробці');

userRouter.use(checkAuth, checkAdmin)

userRouter.post('/create', validateUsername, handleCreate)
userRouter.get('/all', handleGetAll)
userRouter.put('/update/:id', validateUsername, handleUpdate)
userRouter.delete('/delete/:id', handleDelete)

module.exports = userRouter