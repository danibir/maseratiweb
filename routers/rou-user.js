const Router = require('express').Router()

const c_users = require('../controllers/con-user')

Router.get('/login', c_users.login_get)
Router.post('/login', c_users.login_post)

module.exports = Router