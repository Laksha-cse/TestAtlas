const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();


const app = express()
mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connected to mongoDB atlas");
})
.catch((err)=>{
    console.log(err.message)
})

app.listen(process.env.port||3000,()=>{
    console.log(`server is running on port ${process.env.port||3000}`)
})