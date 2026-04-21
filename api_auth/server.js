import 'reflect-metadata';
import 'dotenv/config';
import { AppDataSource } from './src/config/data-source.js';
import app from './src/app.js';

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    console.log('[auth] Database connected.');
    app.listen(PORT, () =>
      console.log(`[auth] Service running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error('[auth] Database connection failed:', err);
    process.exit(1);
  });
