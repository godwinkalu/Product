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