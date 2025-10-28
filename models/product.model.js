const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Please Enter Product Name"],
            unique: [true, "Product Name must be unique"],
            minlength: [3, "Product Name must be at least 3 characters"],
        },

        quantity: {
            type: Number,
            required: true,
            default: 0
        },

        price: {
            type: Number,
            required: true,
            default: 0
        },

        image: {
            type: String,
            required: false,

        }

    },
    {
        timestamps: true
    }
)

const Product = mongoose.model('Product', ProductSchema);

module.exports = Product;