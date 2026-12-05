const User = require('../models/mod-user')
const jwt = require('jsonwebtoken')
const setFMessage = require('../middleware/setFMessageM')

const authenticate = async (req, res, next) => {
    const token = req.cookies?.accessToken
    let user = null

    if (token) {
        try {
            const payload = jwt.verify(token, 'your_jwt_secret')
            user = await User.findOne({ username: payload.username }) || null
        } catch (err) {
            if (err.name === "TokenExpiredError") {
                res.clearCookie('accessToken')
            }
            req.user = null
        }
    }

    req.user = user
    res.locals.user = user

    next()
}
const authLogin = async (req, res, next) => {
    if (!req.user) {
        res.clearCookie('accessToken')
        setFMessage(req, res, 'notice', 'Bruker logget ut; mangler autentisering.')
        return res.redirect('/user/login')
    }
    else 
    {
        const user = await User.findOne({ username: req.user.username })
        if (!user)
        {
            res.clearCookie('accessToken')
            setFMessage(req, res, 'notice', 'Bruker logget ut; kunne ikke finne bruker i database.')
            return res.redirect('/user/login')
        }
    }
    next()
}

const authAdmin = [
    authLogin,
    async (req, res, next) => {
        const user = await User.findOne({ username: req.user.username })
        if (user.isAdmin == false)
        {
            setFMessage(req, res, 'warning', 'Du har ikke tilgang til siden, administratortillatelse kreves.')
            return res.redirect('/')
        }
        next()
    }
]
module.exports = {
    authenticate,
    authLogin,
    authAdmin
}