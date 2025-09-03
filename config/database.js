const mongoose = require("mongoose")
require("dotenv").config()

const DB =  process.env.MONGODB_URI;

mongoose.connect(DB)
.then(()=>{
  console.log(`Data conntected sucessfully`);
  
})
.catch((e)=>{
  console.log(`Error connecting to database`, e.message);
  
})