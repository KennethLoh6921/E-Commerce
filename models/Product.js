const mongoose = require("mongoose");

// Define the Product Schema
const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required"],
        },
        description: {
            type: String,
            required: false, // Optional field
        },
        price: {
            type: Number,
            required: [true, "Product price is required"],
            min: [0, "Price cannot be negative"],
        },
        category: {
            type: String,
            required: [true, "Product category is required"],
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt automatically
    }
);

// Create the Product model
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
