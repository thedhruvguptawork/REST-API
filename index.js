const express = require('express');
const app = express();
const port = 3000;
const fs=require('fs');
const {}=require("./connection")
const userRouter=require("./routes/user");
//Connection
connectMongodb("mongodb://127.0.0.1:27017/Project-01")




const { timeStamp } = require('console');


app.use(express.urlencoded({extended:false}));


app.use("/user",userRouter);


app.listen(port,()=>
    console.log (`Server is running on http://localhost:${port}`));