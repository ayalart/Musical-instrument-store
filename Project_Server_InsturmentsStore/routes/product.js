const express = require("express")
const router = express.Router()
const productController = require("../controllers/productController")
//const Product = require("../models/Product")

router.post("/",productController.creatNewProduct)
router.get("/",productController.getAllProducts)
router.put("/",productController.updateProduct)
router.delete("/",productController.deleteProduct)

module.exports = router