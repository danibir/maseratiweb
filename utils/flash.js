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
    console.log('req.cookies:', req.cookies)
    if (!(req.cookies?.flash)) {
        console.log('no cookie')
        return []
    }
    try {
        const data = JSON.parse(req.cookies.flash)
        console.log('cookie')
        return Array.isArray(data) ? data : [data]
    } catch {
        console.log('broken cookie')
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