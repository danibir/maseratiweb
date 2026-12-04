const flash = require('../utils/flash')
const debugLog = require('./debugLog')

function renderView (req, res, view, para={}) {
    const localMessages = Array.isArray(res.locals.fMessages)
    ? res.locals.fMessages
    : [];

    const cookieMessages = flash.getFlash(req, res);

    const fArr = [
    ...localMessages,
    ...cookieMessages
    ];
    const fMessages = [...new Map(fArr.map(u => [u.message, u])).values()]
    
    const obj = {...para, fMessages}
    debugLog([obj, view])
    res.render(view, obj)
}

module.exports = renderView