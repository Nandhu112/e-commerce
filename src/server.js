import { errors } from 'celebrate';
import compression from 'compression';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import logger from './config/logger.config.js';
import { errorConverter, errorHandler } from './middleware/error.js';
import indexRouter from './routes/index.routes.js';

const server = express();

server.use(helmet());
server.use(cors());
server.use(compression({ level: 6 }));

// parse json request body for other routes
server.use(express.json({ limit: '1mb' }));

server.get('/health', (req, res) => {
    logger.info('Health check');
    logger.info(JSON.stringify(req.headers));
    logger.info('Health Response Done');
    res.send('Hello from E-Commerce API Services');
});

server.use('/', indexRouter);
server.use(errors());
server.use(errorConverter);
server.use(errorHandler);

export default server;
