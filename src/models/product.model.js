import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    // images: [{
    //     key: {
    //         type: String,
    //         required: true,
    //     },
    //     url: {
    //         type: String,
    //         required: true,
    //     },
    // }],
    category: {
        type: String,
    },
    brand: {
        type: String,
    },
    stock: {
        type: Number,
        default: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    createdAt: {
        type: Number,
    },
    updatedAt: {
        type: Number,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
    },
},
    {
        timestamps: {
            currentTime: () => Math.floor(Date.now() / 1000),
        },
    },
);

// Middleware to update the updatedAt field before saving
productSchema.pre('save', function (next) {
    this.updatedAt = Math.floor(Date.now() / 1000);
    next();
});

export const Product = mongoose.model('Product', productSchema);
