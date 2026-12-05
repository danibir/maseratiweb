const dbSetStatus = (status) => (req, res, next) => {
    req.isDBConnected = status
    res.locals.dbFail = !status
    if (!status) {
        console.log('clear cookie')
        res.clearCookie('user')
    }
    next()
}

module.exports = dbSetStatus