console.log()
console.log('/// STARTING SERVER ///')
console.log()
//variables

const express = require('express')
const morgan = require('morgan')
const cookieParser = require('cookie-parser')
const os = require('os')
const path = require('path')
const env = require("dotenv")
const { execSync } = require("child_process");
env.config()

const PORT = process.env.PORT || 3000

const router_main = require('./routers/rou-main')

const db = require('./handlers/connectDb')
const renderErrorPage = require('./handlers/renderErrorPage')

const setLocals = require('./middleware/setLocals')
const dbSetStatus = require('./middleware/dbSetStatus')
const setFMessageM = require('./middleware/setFMessageM')

const app = express()
//config

app.set('view engine', 'ejs')

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))
app.use(cookieParser())
app.use(setLocals)

function getServerIPs() {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  for (const [name, entries] of Object.entries(interfaces)) {
    for (const entry of entries) {
      if (!entry.internal) {
        addresses.push({
          interface: name,
          family: entry.family,
          address: entry.address
        });
      }
    }
  }

  return addresses;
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
    app.use('/', router_main)
    app.use((req, res) => {
        renderErrorPage(res, 404, "No page found.")
    })
    app.listen(PORT, () => {
        
        const count = execSync("git rev-list --count HEAD").toString().trim();
        console.log(`Commit: ${count}`)
        console.log(`Server is running on port ${PORT}`)
        console.log(`Server IPs: `, getServerIPs())

        console.log()
        console.log('/// Listening... ///')
        console.log("")
    })
})