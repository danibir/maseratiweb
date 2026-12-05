const User = require('../models/mod-user')
const jwt = require('jsonwebtoken')
const setFMessage = require('../middleware/setFMessageM')

const authenticate = async (req, res, next) => {
    console.log('authenticate')
    console.log(req.cookies)
    const token = req.cookies?.accessToken
    console.log(token)
    let user = null

    if (token) {
        try {
            const payload = jwt.verify(token, process.env.SECRET)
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
const requireAuth = async (req, res, next) => {
    console.log('require auth')
    if (!req.user) {
        console.log('clear token')
        res.clearCookie('accessToken')
        setFMessage(req, res, 'notice', 'Bruker logget ut; mangler autentisering.')
        return res.redirect('/user/login')
    }
    else 
    {
        const user = await User.findOne({ username: req.user.username })
        if (!user)
        {
            console.log('clear token')
            res.clearCookie('accessToken')
            setFMessage(req, res, 'notice', 'Bruker logget ut; kunne ikke finne bruker i database.')
            return res.redirect('/user/login')
        }
    }
    next()
}

const requireGuest = async (req, res, next) => {
    console.log('require guest')
    if (req.user)
    {
        console.log('not guest!!')
        return res.redirect('/')
    }
    console.log('guest!!')
    return next()
}

const requireAdmin = [
    requireAuth,
    async (req, res, next) => {
        console.log('require admin')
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
    requireAuth,
    requireGuest,
    requireAdmin
}