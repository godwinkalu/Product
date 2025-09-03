const productModel = require("../models/productModels")

exports.addProduct = async (req ,res)=>{


try {
  const {productName, price,quantity, description} = req.body

const productExists = await productModel.findOne({productName});
  if(!productExists){

    return res.status(404).json({
      message:`${productName} already in the database, please update the quantity insted`
    })
  }

  const newproduct = await productModel.create({
    productName,
    price,
    quantity,
    description
  });
  return res.status(201).json({
    message: "product added sucessfully",
    data:newproduct
  }) 
} catch (error) {
  res.status(500).json({
    message:error.message
  })
}

}

exports.getAll = async (req,res)=>{

try {
  const getproduct = await productModel.find()
  return res.status(200).json({
    message: "All product sucessfully retrieved",
    data: getproduct

  })
} catch (error) {
  res.status(500).json({
    message: "error.message"
  })
}

}

exports.oneProduct = async (req,res)=>{

  try {
    const {id} = req.params
    const product = await productModel.findById(id)
    res.status(200).json({
      message:"get all product sucessfully",
      data:product
    })
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

exports.updateProduct = async (req,res)=>{

  try {
    const {id} = req.params
    const {productName, price,quantity,description}= req.body

    const product = await productModel.findById(id)
    if(!product){
      return res.status(404).json({
        message:"Product Not Found"
      })
    }
    const data = {
      productName,
      price,
      quantity,
      description

    }
    const UpdateNewProduct = await productModel.findByIdAndUpdate(id,data, {new:true})

    res.status(200).json({
      message:"Update new product sucessfully",
      data:UpdateNewProduct
    })
    
  } catch (error) {
    res.status(500).json({
      message:"error.message"
    })
  }
}

exports.deleteProduct = async (req,res)=>{

  try {
    const {id} = req.params
    const deleteOne = await productModel.findByIdAndDelete(id)

   return res.status(200).json({
    message:"one product sucessfully deleted",
    data:deleteOne
   })
  } catch (error) {
    res.status(500).json({
      message:"internal server error",
      error:error.message
    })
  }
}