const debugLog = require('./debugLog')

const setMetaData = (req, res, name, metatitle="Unknown page", navpick="") => {
    debugLog(name)
    res.locals.metatitle = metatitle
    res.locals.navpick = navpick
}

module.exports = setMetaData