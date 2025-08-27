import { Joi } from 'celebrate';
import { ObjectId } from 'mongodb';

const email = () => Joi.string().lowercase().email({ minDomainSegments: 2 });

const objectId = () =>
    Joi.string()
        .trim()
        .custom((value, helpers) => {
            if (ObjectId.isValid(value)) return value;
            return helpers.error('any.invalid');
        }, 'ObjectId validator');

export default {
    email,
    objectId,
};
