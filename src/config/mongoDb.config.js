import mongoose from 'mongoose';

import { MONGODB_URI } from './env.config.js';
import { ENVIRONMENT } from './env.config.js';
import logger from './logger.config.js';

let cachedConnection = null;

export const connectToDatabase = async () => {
    if (cachedConnection) {
        return cachedConnection;
    }

    try {
        const options = {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
            maxPoolSize: 10,
            minPoolSize: 5,
            dbName: ENVIRONMENT || 'production',
        };

        mongoose.connection.on('connected', () => {
            logger.info('MongoDB connected successfully');
        });

        mongoose.connection.on('error', (err) => {
            logger.error('MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            logger.info('MongoDB disconnected');
        });

        const connection = await mongoose.connect(MONGODB_URI, options);
        cachedConnection = connection;
        return connection;
    } catch (error) {
        logger.error('MongoDB connection failed:', error);
        throw error;
    }
};

// Graceful shutdown
process.on('SIGINT', async () => {
    try {
        await mongoose.connection.close();
        logger.info('MongoDB connection closed through app termination');
        process.exit(0);
    } catch (err) {
        logger.error('Error closing MongoDB connection:', err);
        process.exit(1);
    }
});
