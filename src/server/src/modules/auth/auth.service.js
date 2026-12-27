const tokenService = require('../tokens/token.service')
const UserDTO = require('../../DTOs/user.dto')

const login = async (user) => {
    try {
        const userDTO = new UserDTO(user)
        const tokens = tokenService.generateTokens(userDTO)
        
        await tokenService.saveToken

        return { tokens, userDTO }
    } catch (err) {
        return err
    }
}

const logout = async (refreshToken) => {
    try {
        const token = await tokenService.removeToken(refreshToken)

        return token
    } catch (err) {
        return err
    }
}

module.exports = {
    login,
    logout
}