import { Router } from 'express';
// import verifyAdminAccess from '../middleware/verifyAdminAccess.js';
import adminController from '../controllers/admin.controller.js';
import adminJoiValidate from '../utils/joiValidate/admin.validate.js';
import { celebrate } from 'celebrate';

const adminRouter = Router();

adminRouter.post(
    '/register',
    celebrate(adminJoiValidate.registerAdmin),
    adminController.register,
);

adminRouter.post(
    '/login',
    celebrate(adminJoiValidate.loginAdmin),
    adminController.login,
);

export default adminRouter; 