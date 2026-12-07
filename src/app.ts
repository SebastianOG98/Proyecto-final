import Fastify from 'fastify';

const fastify = Fastify ({ logger: true});

fastify.get('/', function (request, reply) {
  reply.send({ hello: 'world' });
});

export const buildFastify = () => {
  const fastify = Fastify ({ logger: true});

  fastify.get('/', function (request, reply) {
    reply.send({ hello: 'world' });
  });

  return fastify

}