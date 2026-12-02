import { Worker } from './worker.js';
import { cfg, logger } from './utils.js';

const worker = new Worker(cfg, logger);
worker.start().catch((err) => {
  logger.error('startup error', err);
  process.exit(1);
});

process.on('SIGINT', () => {
  worker.stop().catch((err) => {
    logger.error('shutdown error', err);
    process.exit(1);
  });
});
