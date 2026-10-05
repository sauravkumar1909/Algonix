const mongoose = require('mongoose');

async function main() {
    if (!process.env.DB_CONNECT_STRING) {
        throw new Error('DB_CONNECT_STRING is missing from the environment.');
    }

    await mongoose.connect(process.env.DB_CONNECT_STRING);
    console.log(`MongoDB connected: ${mongoose.connection.name}`);
}

module.exports = main;

