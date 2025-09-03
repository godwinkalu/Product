 const mongoose  =  require("mongoose")

 const  productShema = new mongoose.Schema({
  productName:{
    type: String,
    required:true,
    unique: true,
  },
  price:{
    type:Number,
    required:true,
  }, 
  quantity:{
    type: Number,
    required: true,
  },
  description : {
    type:String,
    required:true,

  },

 }, {timestamps:true})

 const productModel = mongoose.model("products", productShema);

 module.exports = productModel