const express = require("express");
const router = express.Router();
const productController = require("../Controllers/productController");

// Product Routes - All logic is in the controller

// CREATE - Add a new product
router.post("/", productController.createProduct);

// READ - Get all products (with optional category filter)
router.get("/", productController.getAllProducts);

// READ - Get single product by ID
router.get("/:id", productController.getProductById);

// UPDATE - Update a product by ID
router.put("/:id", productController.updateProduct);

// DELETE - Delete a product by ID
router.delete("/:id", productController.deleteProduct);

module.exports = router;
