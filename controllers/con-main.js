const sendMetaData = require('../handlers/sendMetaData')
const setFMessage = require('../handlers/setFMessage')
const renderView = require('../handlers/renderView')

const index_get = (req, res) => {
    sendMetaData(req, res, "index get", "Hjem")
    renderView(req, res, 'index')
}


module.exports = {
    index_get
}