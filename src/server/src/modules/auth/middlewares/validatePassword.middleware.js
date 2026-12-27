const selectUserByEmail = require('../../../repository/user/selectUserByEmail')
const argon2 = require('argon2')

const validatePassword = async (req, res, next) => {
    try {
        const {email, password} = req.validatedData || {}

        if (typeof password !== 'string' || password.length === 0) {
            return res.status(400).json({
                message: 'Invalid email or password'
            })
        }

        const user = await selectUserByEmail(email)

        if(!user || !user.password_hash) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const isValidPassword = await argon2.verify(user.password_hash, password)
        if(!isValidPassword) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        req.user = user

        next()
    } catch (err) {
        next(err)
    }
}

module.exports = validatePassword