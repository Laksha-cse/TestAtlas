const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config()

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("database connected")
})
.catch((err)=>{
    console.group(err)
})


let app = express();
app.listen(process.env.port||4000,()=>{
    console.log("server  is running on port 4000")
})
