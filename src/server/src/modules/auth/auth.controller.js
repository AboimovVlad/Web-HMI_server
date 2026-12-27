const { login, logout, refresh } = require('./auth.service')

const handleLogin = async (req, res, next) =>  {
    try {
        const user = req.user
        const validatedData = req.validatedData
        const {tokens, userDTO} = await login(user, validatedData)

        res.cookie(
            'refreshToken',
            tokens.refreshToken, 
            {
                maxAge: 30*24*60*60*1000,
                httpOnly: true,
                secure: true,      
                sameSite: 'none'   
            }
        )

        return res.status(201).json({
            accessToken: tokens.accessToken,
            user: userDTO
        })
    } catch (err) {
        next(err)
    }
}

const handleLogout = async (req, res, next) =>  {
    try {
        const {refreshToken} = req.cookies
        await logout(refreshToken)

        res.clearCookie('refreshToken', {
            httpOnly: true,
            secure: true,
            sameSite: 'none'
        })
        
        return res.status(200).json({
            message: 'Logged out'
        })
    } catch (err) {
        next(err)
    }
}

const handleRefresh = async (req, res, next) => {
    try {
        const validatedData = req.validatedData
        const {tokens, userDTO} = await refresh(validatedData.user, validatedData.tokenFromDB)

        res.cookie(
            'refreshToken',
            tokens.refreshToken, 
            {
                maxAge: 30*24*60*60*1000,
                httpOnly: true,
                secure: true,      
                sameSite: 'none'   
            }
        )

        return res.status(201).json({
            accessToken: tokens.accessToken,
            user: {...userDTO}
        })
    } catch (err) {
        next(err)
    }
}

module.exports = {
    handleLogin,
    handleLogout,
    handleRefresh
}