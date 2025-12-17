const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("../E-Commerce/Routes/productRoutes");

const app = express();

app.use(express.json());

mongoose
    .connect("mongodb://127.0.0.1:27017/online_store")
    .then(() => {
        console.log("MongoDB connected");
        app.listen(3000, () => {
            console.log("Server running on port 3000");
        });
    })
    .catch();

app.use("/product", productRoutes);
