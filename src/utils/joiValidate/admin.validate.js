import { Joi } from 'celebrate';

const registerAdmin = {
    body: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
        name: Joi.string().min(2).max(100).required(),
    }),
};

const loginAdmin = {
    body: Joi.object({
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    }),
};

export default {
    registerAdmin,
    loginAdmin,
};
