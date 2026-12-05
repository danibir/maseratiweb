const Router = require('express').Router()

const c_events = require('../controllers/con-events')

Router.get('/', c_events.events_get)

module.exports = Router