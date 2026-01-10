import express from "express"
import bodyParser from "body-parser"
import dotenv from "dotenv"
import contactroute from "./routes/contactroute.js"
import registerroute from "./routes/registerroute.js"
import loginroute from "./routes/loginroute.js"
import providerroute from "./routes/providerroute.js"
import slotroute from "./routes/slotroute.js"
import providerbookings from "./routes/providerBookingsroute.js"
import viewbookingroute from "./routes/viewbookingroute.js"
import reviewroute from "./routes/reviewsroute.js"
import { connectdb } from "./config/db.js"
import cors from "cors"
import bookingroute from "./routes/bookingroute.js"

dotenv.config()
const app = express()
app.use(cors())



app.use(express.json())
app.use(bodyParser.json())

const port = process.env.PORT || 5000
const uri = process.env.MONGO_URI

// ✅ Start server after DB connect
async function start() {
  try {
    await connectdb(uri)
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`)
    })
  } catch (err) {
    console.error("❌ DB Connection failed", err)
  }
}
start()

// Routes
app.use("/api", contactroute)
app.use("/user", registerroute)
app.use("/user", loginroute)
app.use("/serviceprovider", providerroute)
app.use("/provider", slotroute)
app.use("/slot", bookingroute)
app.use("/providerbookings", providerbookings)
app.use("/reviews", reviewroute)
app.use("/viewbooking", viewbookingroute)

// Fallback route (to debug 404s)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" })
})
