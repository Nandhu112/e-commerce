import { Joi } from 'celebrate';
import customJoi from '../customJoi.js';

const createProduct = {
    body: Joi.object().keys({
        title: Joi.string().required(),
        price: Joi.number().min(0).required(),
        description: Joi.string().optional(),
        category: Joi.string().optional(),
        brand: Joi.string().optional(),
        stock: Joi.number().min(0).optional(),
        isActive: Joi.boolean().optional(),
    }),
};

const updateProduct = {
    params: Joi.object().keys({
        productId: customJoi.objectId().required(),
    }),
    body: Joi.object().keys({
        title: Joi.string().optional(),
        price: Joi.number().min(0).optional(),
        description: Joi.string().optional(),
        category: Joi.string().optional(),
        brand: Joi.string().optional(),
        stock: Joi.number().min(0).optional(),
        isActive: Joi.boolean().optional(),
    }),
};

const listProducts = {
    query: Joi.object().keys({
        page: Joi.string().min(1).required(),
        limit: Joi.string().min(1).max(100).required(),
        sortBy: Joi.string().valid('price', 'createdAt').default('createdAt'),
        order: Joi.string().valid('1', '-1').default('-1'),
        isActive: Joi.boolean().optional().default(true),
    }),
};

export default {
    createProduct,
    updateProduct,
    listProducts,
};