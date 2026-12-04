const setLocals = (req, res, next) => {
    res.locals.fMessages = []
    next()
}

module.exports = setLocals