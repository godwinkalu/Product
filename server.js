const express = require("express")
require("./config/database");
const app = express()
app.use(express.json())
const port = 9090
const productRouter = require("./routes/productRouter")

app.use(productRouter)

app.listen(port, ()=>{
  console.log(`server is running on port ${port}`);
  
}) 