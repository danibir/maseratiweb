const debugLog = require('../handlers/debugLog')

function addFlashCookie(req, res, message, type = 'undefined') {
    let oldPayload = readFlash(req)
    const addition = { message, type }
    if (!Array.isArray(oldPayload))
        oldPayload = [oldPayload]
    oldPayload.push(addition)
    const payload = JSON.stringify(oldPayload)
    res.cookie('flash', payload, {
        sameSite: 'strict',
        maxAge: 5000
    })
}

function readFlash(req) {
    debugLog('req.cookies:', req.cookies)
    if (!(req.cookies?.flash)) {
        debugLog('no cookie')
        return []
    }
    try {
        const data = JSON.parse(req.cookies.flash)
        debugLog('cookie')
        return Array.isArray(data) ? data : [data]
    } catch {
        debugLog('broken cookie')
        return [{
            message: req.cookies.flash,
            type: 'broken'
        }]
    }
}

function getFlash(req, res) {
    const data = readFlash(req)
    if (req.cookies?.flash) {
        res.clearCookie("flash", {
        sameSite: "strict",
        path: "/"
    });
  }
    return data
}

module.exports = { 
    addFlashCookie, 
    getFlash 
}