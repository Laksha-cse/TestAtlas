
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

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
