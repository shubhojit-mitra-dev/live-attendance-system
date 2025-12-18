import { app } from './server/server.js'
import { connectDB } from './config/db.config.js'
import 'dotenv/config'

const PORT = process.env.PORT

app.listen(PORT, () => {
  connectDB();
  console.log("server running on port", PORT)
})
