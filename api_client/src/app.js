import express from "express"
import 'dotenv/config';
import clientRoutes from "./routes/clientRoutes.js"
import { authMiddleware } from "./middleware/authMiddleware.js"

const app = express()

app.use(express.json())

// Protect all client routes — valid JWT required
app.use(authMiddleware)

app.use("/api/clients", clientRoutes)

export default app
