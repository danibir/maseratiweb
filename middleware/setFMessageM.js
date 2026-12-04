const setFMessage = require('../handlers/setFMessage')

const setFMessageM = (type, message, keep=false) => (req, res, next) => {
    setFMessage(req, res, type, message, keep)
    next()
}

module.exports = setFMessageM