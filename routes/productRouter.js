const { addProduct, getAll, oneProduct, updateProduct, deleteProduct } = require("../controller/productControlleer")

const router  = require("express").Router()


router.post("/product", addProduct)
router.get("/product", getAll)
router.get("/product/:id", oneProduct)
router.put("/product/:id",updateProduct)
router.delete("/product/:id",deleteProduct)

module.exports= router