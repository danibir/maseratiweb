console.log('/// STARTING SERVER ///')
//variables

const express = require('express')
const morgan = require('morgan')
const cookieParser = require('cookie-parser')
const os = require('os')
const path = require('path')
const env = require("dotenv")
env.config()

const PORT = process.env.PORT || 3000

const router_main = require('./routers/rou-main')
const router_user = require('./routers/rou-user')
const router_events = require('./routers/rou-events')

const db = require('./handlers/connectDb')
const renderErrorPage = require('./handlers/renderErrorPage')

const auth = require('./middleware/auth')
const setLocals = require('./middleware/setLocals')
const dbSetStatus = require('./middleware/dbSetStatus')
const setFMessageM = require('./middleware/setFMessageM')

const app = express()
//config

app.set('view engine', 'ejs')

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))
if ((process.env.DEBUG || 0) == 1)
    app.use(morgan('dev'))
app.use(cookieParser())
app.use(setLocals)

function getServerIPs() {
  const interfaces = os.networkInterfaces()
  const addresses = []
  for (const [name, entries] of Object.entries(interfaces)) {
    for (const entry of entries) {
      if (!entry.internal) {
        addresses.push({
          interface: name,
          family: entry.family,
          address: entry.address
        })}}}
  return addresses
}

app.use(setFMessageM("notice", "Dette nettstedet er ikke ferdig ennå. Kom tilbake senere."))
//routers
Promise.all([
    db.mainDb.asPromise(),
])
.then(()=>{
    dbSetStatus(true)
    console.log('Database connection success.')
})
.catch((err)=>{
    dbSetStatus(false)
    app.use(setFMessageM('warning', "Advarsel! Mangler tilgang til databasen, noen sider er ikke tilgjenglige."))
    console.log(`Database connection failure. Error: ${err}`)
})
.finally(()=>{
    app.use(auth.authenticate)

    app.use('/', router_main)
    app.use('/user/', router_user)
    app.use('/events/', router_events)
    app.use((req, res) => {
        renderErrorPage(res, 404, "No page found.")
    })
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
        console.log(`Server IPs: `, getServerIPs())
        console.log(`Debug status: ${process.env.DEBUG || 0}`)
        console.log('/// Listening... ///')
    })
})