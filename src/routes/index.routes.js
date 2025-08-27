import { Router } from 'express';
import adminRouter from './admin.routes.js';
import productRouter from './product.route.js';

const indexRouter = Router();

indexRouter.use('/admin', adminRouter);
indexRouter.use('/product', productRouter);

export default indexRouter;
