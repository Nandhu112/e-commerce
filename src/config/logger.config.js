import { createLogger, format, transports } from 'winston';
import { IS_PRODUCTION } from './env.config.js';

const logger = createLogger({
    level: IS_PRODUCTION ? 'info' : 'debug',
    format: format.combine(
        IS_PRODUCTION ? format.uncolorize() : format.colorize(),
        format.splat(),
        format.timestamp(),
        format.printf(({ level, message, timestamp, stack, ...metadata }) => {
            const logTimestamp = new Date(timestamp);
            let log = `${logTimestamp} | ${level} | ${message} ${stack || ''}`;

            if (
                !(
                    Object.entries(metadata).length === 0 &&
                    metadata.constructor === Object
                )
            ) {
                log += ` | ${JSON.stringify(metadata)}`;
            }

            return log;
        }),
    ),
    transports: [new transports.Console()],
});

export default logger;
