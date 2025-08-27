// Server configuration
export const SERVER_NAME = process.env.SERVER_NAME || 'E-Commerce API Services';
export const SERVER_PORT = process.env.SERVER_PORT || 5050;
export const ENVIRONMENT =
    process.env.NODE_ENVIRONMENT || process.env.NODE_ENV || 'development';
export const IS_PRODUCTION = ENVIRONMENT === 'production';

// MongoDB configuration
export const MONGODB_URI = process.env.MONGODB_URI;

// Jwt configuration
export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRY = process.env.JWT_EXPIRY;
