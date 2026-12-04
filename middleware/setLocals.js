const setLocals = (req, res, next) => {
    req.debug = process.env.DEBUG == 1 || false
    
    res.locals.fMessages = []
    next()
}

module.exports = setLocals