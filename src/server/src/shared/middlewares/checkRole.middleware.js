const checkAdmin = (req, res, next) => {
    const role = req.user?.role
    if (role !== 'admin'){
        return res.status(403).json({
            error: 'forbidden'
        })
    }

    next()
}

module.exports = checkAdmin