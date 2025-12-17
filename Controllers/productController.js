const Product = require("../models/Product");

// Controller object to hold all product-related functions
const productController = {
    // 1. CREATE - Add a new product
    createProduct: async (req, res) => {
        try {
            // Create new product from request body
            const product = new Product(req.body);

            // Save to database
            await product.save();

            // Send success response
            res.status(201).json({
                success: true,
                message: "Product created successfully",
                data: product,
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: "Error creating product",
                error: error.message,
            });
        }
    },

    // 2. READ - Get all products (with optional category filter)
    getAllProducts: async (req, res) => {
        try {
            // Get category from query parameters
            const { category } = req.query;

            // Build filter object
            const filter = category ? { category } : {};

            // Find products with filter
            const products = await Product.find(filter);

            res.status(200).json({
                success: true,
                count: products.length,
                data: products,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error fetching products",
                error: error.message,
            });
        }
    },

    // 3. READ - Get single product by ID
    getProductById: async (req, res) => {
        try {
            const product = await Product.findById(req.params.id);

            // Check if product exists
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found",
                });
            }

            res.status(200).json({
                success: true,
                data: product,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error fetching product",
                error: error.message,
            });
        }
    },

    // 4. UPDATE - Update a product by ID
    updateProduct: async (req, res) => {
        try {
            // Find and update the product
            const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
                new: true, // Return the updated document
                runValidators: true, // Run schema validators
            });

            // Check if product exists
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found",
                });
            }

            res.status(200).json({
                success: true,
                message: "Product updated successfully",
                data: product,
            });
        } catch (error) {
            res.status(400).json({
                success: false,
                message: "Error updating product",
                error: error.message,
            });
        }
    },

    // 5. DELETE - Delete a product by ID
    deleteProduct: async (req, res) => {
        try {
            const product = await Product.findByIdAndDelete(req.params.id);

            // Check if product exists
            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: "Product not found",
                });
            }

            res.status(200).json({
                success: true,
                message: "Product deleted successfully",
                data: product,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: "Error deleting product",
                error: error.message,
            });
        }
    },
};

module.exports = productController;
