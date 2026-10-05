const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'title-ensuring-wisplike-93615.db.redis.io',
        port: 19077
    }
});

module.exports = redisClient;