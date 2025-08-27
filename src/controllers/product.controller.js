import httpStatus from 'http-status';
import catchAsync from '../utils/catchAsync.js';
import { Product } from '../models/product.model.js';
import { connectToDatabase } from '../config/mongoDb.config.js';
import { ProductService } from '../service/index.service.js';

const createProduct = catchAsync(async (req, res) => {
    const { title, description, price, category, brand, stock, isActive = true } = req.body;
    connectToDatabase();
    const product = await Product.create({
        title,
        description,
        price,
        category,
        brand,
        stock,
        isActive,
        createdBy: req.user.user_id,
        updatedBy: req.user.user_id,
    });

    res.status(httpStatus.CREATED).json({
        status: 'success',
        data: {
            product,
        },
    });
});

const updateProduct = catchAsync(async (req, res) => {
    const { productId } = req.params;
    const { title, description, price, category, brand, stock, isActive } = req.body;
    connectToDatabase();
    const product = await Product.findById(productId);
    if (!product) {
        return res.status(httpStatus.NOT_FOUND).json({
            status: 'fail',
            message: 'Product not found',
        });
    }

    if (title) {
        product.title = title;
    }
    if (description) {
        product.description = description;
    }
    if (price) {
        product.price = price;
    }
    if (category) {
        product.category = category;
    }
    if (brand) {
        product.brand = brand;
    }
    if (stock) {
        product.stock = stock;
    }
    if (req.body.hasOwnProperty('isActive')) {
        product.isActive = req.body.isActive;
    }
    product.updatedBy = req.user.user_id;

    await product.save();

    res.status(httpStatus.OK).json({
        status: 'success',
        data: {
            product,
        },
    });
});

const listProducts = catchAsync(async (req, res) => {
    const { page, limit, sortBy, order, isActive= true } = req.query;
    connectToDatabase();
    const filter = {
        isActive: isActive
    }
    const sort = {
        [sortBy]: order === '1' ? 1 : -1
    };
    const products = await ProductService.listProducts(page, limit, filter, sort);
    res.status(httpStatus.OK).json({
        status: 'success',
        products,
    });
});

export default {
    createProduct,
    updateProduct,
    listProducts,
};
