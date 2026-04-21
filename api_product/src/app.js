import express from "express"
import 'dotenv/config';
import productRoutes from "./routes/productRoutes.js"
import { authMiddleware } from "./middleware/authMiddleware.js"

const app = express()

app.use(express.json())

// Protect all product routes — valid JWT required
app.use(authMiddleware)

app.use("/api/products", productRoutes)

export default app
