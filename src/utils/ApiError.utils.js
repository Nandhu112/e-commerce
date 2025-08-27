class ApiError extends Error {
    constructor(
        statusCode,
        message,
        messageCode = 'UNDEFINED_ERROR',
        data = {},
        isOperational = true,
        stack = '',
    ) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        this.data = data;
        this.messageCode = messageCode;

        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }

        this.extensions = {
            apiError: {
                statusCode: this.statusCode,
                message: this.message,
                messageCode: this.messageCode,
                data: this.data,
                isOperational: this.isOperational,
                stack: this.stack,
            },
        };
    }
}

export default ApiError;
