const Router = require('express').Router()

const auth = require('../middleware/auth')

const c_users = require('../controllers/con-user')

Router.get('/login', auth.requireGuest, c_users.login_get)
Router.post('/login', auth.requireGuest, c_users.login_post)
Router.get('/profile/:user', c_users.profile_get)

module.exports = Router