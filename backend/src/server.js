import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';

async function start() {
  await connectDatabase();
  const server = app.listen(env.PORT, () => console.log(`WorkForce API listening on port ${env.PORT}`));
  const shutdown = (signal) => {
    console.log(`${signal} received. Closing server...`);
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}
start().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});
