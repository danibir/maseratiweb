const sendMetaData = require('../handlers/sendMetaData')
const setFMessage = require('../handlers/setFMessage')
const renderView = require('../handlers/renderView')

const events_get = (req, res) => {
    sendMetaData(req, res, "Events get", "Hendelser")
    renderView(req, res, 'events')
}


module.exports = {
    events_get
}