const ALLOWED_ROLES = ['admin', 'operator']

const validateUsername = (req, res, next) => {
    const { userName, role } = req.body || {}

    if (typeof userName !== 'string') {
        return res.status(400).json({
            error: 'validation_error',
            message: 'Имя пользователя должно быть строкой'
        })
    }

    const trimmedName = userName.trim()

    const latinRegex = /^[A-Za-z\s]{2,50}$/
    if (!latinRegex.test(trimmedName)) {
        return res.status(400).json({
            error: 'validation_error',
            message: 'Имя пользователя должно содержать только латинские буквы (2–50 символов)'
        })
    }

    if (!ALLOWED_ROLES.includes(role)) {
        return res.status(400).json({
            error: 'validation_error',
            message: `Недопустимая роль. Разрешены: ${ALLOWED_ROLES.join(', ')}`
        })
    }

    req.validatedUser = {
        userName: trimmedName.replace(/\s+/g, ' '),
        role
    }

    next()
}

module.exports = validateUsername