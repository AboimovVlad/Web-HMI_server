const { createUser, getAll, update, deleteService } = require('./user.service')

const handleCreate = async (req, res, next) => {
    try {
        const { userName, role} =  req.validatedUser

        const { email, customPassword } = await createUser(userName, role)

        return res.status(200).json({
            email: email,
            secretPassword: customPassword
        })
    } catch (err) {
        next(err)
    }
}

const handleGetAll = async (req, res, next) => {
    try {
        const allUsers = await getAll()
        return res.status(200).json({
            users: allUsers
        })
    } catch (err) {
        next(err)
    }
}

const handleUpdate = async (req, res, next) => {
    try {
        const id = req.params.id || req.body?.id
        const {userName, role} = req.validatedUser

        const userDTO = await update(id, userName, role)

        return res.status(200).json({
            user: {...userDTO}
        })
    } catch (err) {
        next(err)
    }
}

const handleDelete = async (req, res, next) => {
    try {
        const id = req.params.id || req.body?.id
        const deletedUser = await deleteService(id)

        return res.status(200).json({
            message: 'User deleted',
            user: deletedUser
        })
    } catch (err) {
        next(err)
    }
}

module.exports = {
    handleCreate,
    handleGetAll,
    handleUpdate,
    handleDelete
}