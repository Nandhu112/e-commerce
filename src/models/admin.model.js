import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    createdAt: {
        type: Number,
    },
    updatedAt: {
        type: Number,
    },
},
    {
        timestamps: {
            currentTime: () => Math.floor(Date.now() / 1000),
        },
    },
);

export const Admin = mongoose.model('Admin', adminSchema);
