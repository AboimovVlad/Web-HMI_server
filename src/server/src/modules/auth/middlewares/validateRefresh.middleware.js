const tokenService = require('../../tokens/token.service')

const validateRefresh = async (req, res, next) => {
    try {
        const {refreshToken} = req.cookies || {}
        if (!refreshToken) {
            return res.status(401).json({
                error: 'unauthorized',
                message: 'користувач не авторизован'
            })
        }

        const userData = tokenService.validateRefresh(refreshToken)
        if (!userData) {
            return res.status(401).json({
                error: 'unauthorized',
                message: 'користувач не авторизован'
            })
        }

        const tokenFromDB = await tokenService.findToken(refreshToken)
        if (!tokenFromDB) {
            return res.status(401).json({
                error: 'unauthorized',
                message: 'користувач не авторизован'
            })
        }

        req.validatedData = {
            user: userData,
            tokenFromDB: tokenFromDB
        }

        next()
    } catch (err) {
        next(err)
    }
}

module.exports = validateRefresh