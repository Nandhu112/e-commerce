import jsonwebtoken from 'jsonwebtoken';
import { JWT_SECRET, JWT_EXPIRY } from '../config/env.config.js';

const signToken = async (payload) => {
    return jsonwebtoken.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRY });
};

const verifyToken = async (token) => {
    return jsonwebtoken.verify(token, JWT_SECRET);
};

export default {
    signToken,
    verifyToken,
};