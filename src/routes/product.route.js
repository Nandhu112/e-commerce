import { Router } from 'express';
import verifyAdminAccess from '../middleware/verifyAdminAccess.js';
import productController from '../controllers/product.controller.js';
import productJoiValidate from '../utils/joiValidate/product.validate.js';
import { celebrate } from 'celebrate';

const productRouter = Router();

productRouter.post(
    '/create',
    celebrate(productJoiValidate.createProduct),
    verifyAdminAccess,
    productController.createProduct,
);

productRouter.put(
    '/update/:productId',
    celebrate(productJoiValidate.updateProduct),
    verifyAdminAccess,
    productController.updateProduct,
);

productRouter.get('/list',
    celebrate(productJoiValidate.listProducts),
    verifyAdminAccess,
    productController.listProducts,
);

export default productRouter;
