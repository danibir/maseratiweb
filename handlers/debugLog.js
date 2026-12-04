const debugLog = (message) => {
    if (process.env.DEBUG == 1)
        console.log(message)
}

module.exports = debugLog