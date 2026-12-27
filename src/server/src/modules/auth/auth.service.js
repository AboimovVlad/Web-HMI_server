const tokenService = require('../tokens/token.service')
const UserDTO = require('../../DTOs/user.dto')
const selectUserById = require('../../repository/user/selectUserById')

const login = async (user, validatedData) => {
    const userDTO = new UserDTO(user)
    const tokens = tokenService.generateTokens({...userDTO})
    const { device } = validatedData
        
    await tokenService.saveToken(user.id, device, tokens.refreshToken)

    return { tokens, userDTO }
}

const logout = async (refreshToken) => {
    if (!refreshToken) return null
    const token = await tokenService.removeToken(refreshToken)
    return token
}

const refresh = async (userData, tokenFromDB) => {
    const user = await selectUserById(userData.id)
    if (!user) {
        const err = new Error('Пользователь не найден')
        err.status = 401
        throw err
    }
    
    const userDTO = new UserDTO(user)
    const tokens = tokenService.generateTokens({...userDTO})
    await tokenService.saveToken(user.id, tokenFromDB.device_info, tokens.refreshToken)

    return {tokens, userDTO}
}

module.exports = {
    login,
    logout,
    refresh
}