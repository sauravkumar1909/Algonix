const { createClient }  = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'amateur-afterthought-harbor-97797.db.redis.io',
        port:13467
    }
});

module.exports = redisClient;