const flash = require('../utils/flash')

const setFMessage = (req, res, type, message, keep=false) => {
    if (keep) {
        flash.addFlashCookie(req, res, message, type)
        if (!Array.isArray(res.locals.fMessages))
            res.locals.fMessages = []
    } else {
        res.locals.fMessages.push({ message, type })
    }
}

module.exports = setFMessage