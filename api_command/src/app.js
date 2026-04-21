import express from 'express';
import 'dotenv/config';
import commandRoutes from './routes/commandRoutes.js';
import { authMiddleware } from './middleware/authMiddleware.js';

const app = express();

app.use(express.json());

// Protect all command routes — valid JWT required
app.use(authMiddleware);

// Routes
app.use('/api/commands', commandRoutes);

export default app;