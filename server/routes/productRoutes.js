const authMiddleware = require("../authMiddelware/authMiddleware");
const {createProduct, getProduct}= require("../controller/productController");

const express = require("express")
const router= express.Router()

router.post("/create",authMiddleware, createProduct);
router.get("/get", authMiddleware, getProduct)

module.exports=router;