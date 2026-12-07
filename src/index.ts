import { buildFastify } from './app.js';

const fastify = buildFastify();

fastify.listen ({ port: 3000 },  (err, address) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  fastify.log.info(`Server running in ${address}`);
});