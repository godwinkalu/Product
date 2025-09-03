const { addProduct, getAll, oneProduct } = require("../controller/productControlleer")

const router  = require("express").Router()


router.post("/product", addProduct)
router.get("/product", getAll)
router.get("/product/:id", oneProduct)

module.exports= router