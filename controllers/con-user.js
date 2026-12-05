const sendMetaData = require('../handlers/sendMetaData')
const setFMessage = require('../handlers/setFMessage')
const renderView = require('../handlers/renderView')
const User = require('../model/mod-user')
const jwt = require('jsonwebtoken')

const login_get = (req, res) => {
    sendMetaData(req, res, "Login get", "Logg inn")
    renderView(req, res, 'login')
}

const login_post = async (req, res) => {
    const username = req.body.username
    const password = req.body.password

    let fail = true

    console.log('prefind')
    const user = await User.findOne({ username })
    console.log('postfind')
    if (user)
    {
        console.log(user)
        const verified = await user.verifyPassword(password)
        if (verified) 
        {   
            fail = false
            const token = jwt.sign({ username }, 'your_jwt_secret', { expiresIn: '31m' })
            res.cookie('accessToken', token, { httpOnly: true, sameSite: 'strict'})
            setFMessage(req, res, 'success', "Logget inn!", true)
            res.redirect('/')
        }
    }
    if (fail == true)
    {
        setFMessage(req, res, 'warning', 'Feil brukernavn eller passord.', true)
        res.redirect('/user/login')
    }
}

module.exports = {
    login_get,
    login_post
}