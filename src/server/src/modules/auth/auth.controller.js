const { login, logout } = require('./auth.service')

const handleLogin = async (req, res, next) =>  {
    try {
        const user = req.user
        const {tokens, userDTO} = await login(user)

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
        const token = await logout(refreshToken)

        res.clearCookie('refreshToken')
        return res.status(200).json({
            ...token
        })
    } catch (err) {
        next(err)
    }
}

module.exports = {
    handleLogin,
    handleLogout
}