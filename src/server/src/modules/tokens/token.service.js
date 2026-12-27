const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { env } = require('../../config/env')
const insertRefresh = require('../../repository/refresh/insertRefresh')
const updateRefresh = require('../../repository/refresh/updateRefresh')
const deleteRefresh = require('../../repository/refresh/deleteRefresh')
const selectRefreshByIdDevice = require('../../repository/refresh/selectRefreshByIdDevice')
const selectByToken = require('../../repository/refresh/selectByToken')

class TokenService {
    hashToken(token) {
        return crypto.createHash('sha256').update(token).digest('hex')
    }

    generateTokens(payload) {
        const accessToken = jwt.sign(
            payload,
            env.secretAcces,
            {
                expiresIn: '30m'
            }
        )

        const refreshToken = jwt.sign(
            payload,
            env.secretRefresh,
            {
                expiresIn: '30d'
            }
        )

        return {
            accessToken,
            refreshToken
        }
    }

    async saveToken(userId, device, refreshToken) {
        const tokenData = await selectRefreshByIdDevice(userId, device)
        const refresh_hash = this.hashToken(refreshToken)
        
        if (tokenData) {
            tokenData.token_hash = refresh_hash
            return updateRefresh(tokenData)
        }

        const token = await insertRefresh(userId, device, refresh_hash)

        return token
    }

    async removeToken(refreshToken) {
        const refresh_hash = this.hashToken(refreshToken)
        const tokenData = await deleteRefresh(refresh_hash)
        return tokenData
    }

    async findToken(refreshToken) {
        const refresh_hash = this.hashToken(refreshToken)
        const tokenData = await selectByToken(refresh_hash)
        return tokenData
    }

    validateRefresh(refreshToken) {
        try {
            const userData = jwt.verify(refreshToken, env.secretRefresh)
            return userData
        } catch (error) {
            return null
        }
    }

    validateAccess(accessToken) {
        try {
            const userData = jwt.verify(accessToken, env.secretAcces)
            return userData
        } catch (error) {
            return null
        }
    }
}

module.exports = new TokenService()