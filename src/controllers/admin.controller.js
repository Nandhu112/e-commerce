import httpStatus from 'http-status';
import ApiError from '../utils/ApiError.utils.js';
import catchAsync from '../utils/catchAsync.js';
import { Admin } from '../models/admin.model.js';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '../config/mongoDb.config.js';
import { JWTService } from '../service/index.service.js';

const register = catchAsync(async (req, res) => {
    const { email, password, name } = req.body;
    connectToDatabase();
    const existingDoc = await Admin.findOne({ email });
    if (existingDoc) {
        throw new ApiError(httpStatus.BAD_REQUEST, 'Admin with this email already exists');
    }
    const admin = new Admin({ email, password: bcrypt.hashSync(password, 8), name });
    await admin.save();
    return res.status(httpStatus.CREATED).json({ message: 'Admin registered successfully' });
});

const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    connectToDatabase();
    const admin = await Admin.findOne({ email });
    if (!admin || !bcrypt.compareSync(password, admin.password)) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid email or password');
    }
    const token = await JWTService.signToken({ user_id: admin._id, name: admin.name, userType: 'admin' });
    return res.status(httpStatus.OK).json({ message: 'Login successful', token });
});


export default {
    register,
    login,
};