const express = require("express")
const router = express.Router()
const basketController = require("../controllers/basketController")
const verifyJWT = require("../middleware/verifyJWT")
 

router.use(verifyJWT)

router.post("/",basketController.creatNewBasket)
router.get("/",basketController.getAllForUser)
router.delete("/",basketController.deletePInBasket)

module.exports = router

