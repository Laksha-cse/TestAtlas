
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
app.use(express.json())


let userschema = mongoose.Schema({
    name : {
        type : String,
        required : [true,"name is required"],
        minLength : [3,"atleast 3 characters needed"]
    },
    age : {
        type : Number,
        required : [true,"age is required"],
        min : [18,"age should be  greater than 18"]
    },
    email :{
        type : String,
        unique : [true,"email already registered"],
        required  : [true,"please pass email"]
    },
    password : {
        type : String,
        required : [true,"password is required"],
        minLength : [8,"min 8 characters needed"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userschema);


app.post("/register",(req,res)=>{
    let body = req.body;
    userModel.create(body)
    .then(()=>{
        console.log("user registered")
    })
    .catch((err)=>{
        console.log(err)
    })
})

app.post("/users",(req,res)=>{
    userModel.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("connected to MongoDB Atlas");
})
.catch((err) => {
    console.log(err.message);
});

app.listen(process.env.PORT || 4000, () => {
    console.log(`server is running on port ${process.env.PORT || 4000}`);
});
