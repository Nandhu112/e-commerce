import { JWTService } from '../service/index.service.js';
import ApiError from '../utils/ApiError.utils.js';
import httpStatus from 'http-status';

const verifySuperUserAccess = async (req, res, next) => {
    try {
        const accessToken = req.headers['x-access-token'];

        // check if accessToken exists
        if (!accessToken)
            throw new ApiError(
                httpStatus.UNAUTHORIZED,
                'Access token required',
            );

        // verify accessToken
        const tokenPayload = await JWTService.verifyToken(accessToken);

        const { user_id, userType } = tokenPayload;

        if (!userType || userType !== 'admin')
            throw new ApiError(
                httpStatus.FORBIDDEN,
                'Accessible by admins only',
            );

        req.user = {
            userType: userType,
            user_id: user_id,
        };
        return next();
    } catch (error) {
        return next(error);
    }
};

export default verifySuperUserAccess;
