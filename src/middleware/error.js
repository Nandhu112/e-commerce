import httpStatus from 'http-status';
import logger from '../config/logger.config.js';
import { ENVIRONMENT } from '../config/env.config.js';
import ApiError from '../utils/ApiError.utils.js';

const errorConverter = (err, req, res, next) => {
    if (err instanceof ApiError) return next(err);

    const statusCode = err.statusCode
        ? httpStatus.BAD_REQUEST
        : httpStatus.INTERNAL_SERVER_ERROR;
    const message = err.message || httpStatus[statusCode];
    const error = new ApiError(statusCode, message, null, false, err.stack);

    next(error);
};

const errorHandler = (err, req, res, next) => {
    const { statusCode, message } = err;
    if (statusCode >= httpStatus.INTERNAL_SERVER_ERROR) {
        logger.error(`INTERNAL_SERVER_ERROR_INFO_START ${message || ''}`);
        const { method, url, query, body } = req || {};
        logger.info(`${method} ${url}\n`);
        logger.info('QUERY', query);
        logger.info('BODY', body);
        logger.error(err);
        logger.error('INTERNAL_SERVER_ERROR_INFO_END');
    }

    res.locals.errorMessage = message;

    const response = {
        code: statusCode,
        message,
        ...(ENVIRONMENT === 'development' && { stack: err.stack }),
    };

    logger.error(err);

    res.status(statusCode).send(response);

    return next();
};

export { errorConverter, errorHandler };
