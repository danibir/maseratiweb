const sendMetaData = require('../handlers/sendMetaData')
const setFMessage = require('../handlers/setFMessage')
const renderView = require('../handlers/renderView')
const User = require('../models/mod-user')
const jwt = require('jsonwebtoken')

const login_get = (req, res) => {
    sendMetaData(req, res, "Login get", "Logg inn")
    renderView(req, res, 'login')
}

const login_post = async (req, res) => {
    sendMetaData(req, res, "Login post")
    const username = req.body.username
    const password = req.body.password

    let fail = true

    const user = await User.findOne({ username })
    if (user)
    {
        console.log(user)
        const verified = await user.verifyPassword(password)
        if (verified) 
        {   
            fail = false
            const token = jwt.sign({ username }, process.env.SECRET, { expiresIn: '60m' })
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
const profile_get = async (req, res) => {
    sendMetaData(req, res, "Profile get", "Profil")
    const username = req.params.user
    const user = await User.findOne({ username })
    if (user) {
        renderView(req, res, 'profile', { profile: user })
    } else {

    }
}

module.exports = {
    login_get,
    login_post,
    profile_get
}