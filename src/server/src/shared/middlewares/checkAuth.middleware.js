const tokenService = require('../../modules/tokens/token.service')

const checkAuth = (req, res, next) => {
    try {
        const authorization = req.headers.authorization
        
        if(!authorization) {
            return res.status(401).json({
                error: "unauthorized"
            })
        }

        const [scheme, accessToken] = authorization.split(' ')
        if (scheme !== 'Bearer' || !accessToken) {
            return res.status(401).json({
                 error: 'unauthorized'
            })
        }

        const userData = tokenService.validateAccess(accessToken)
        if(!userData) {
            return res.status(401).json({
                error: "unauthorized"
            })
        }

        req.user = userData
        next()
    } catch (error) {
        return res.status(401).json({
            error: "unauthorized"
        })
    }
}

module.exports = checkAuth