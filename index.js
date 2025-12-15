const express = require('express');
const app = express();
const port = 3000;
const fs=require('fs');
const mongoose = require("mongoose");
//Connection
mongoose.connect('mongodb://127.0.0.1:27017/Project-01')
.then(()=>console.log("Mongodb connected"))
.catch(err=>console.log("Mongo error"))

//Schema
const userSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
    },
    lastName:{
        type: String,
    },
    email:{
        type:String,
        required : true,
        unique : true,
    },
    jobTitle:{
        type:String,
    },
    gender:{
        type:String,
    }
    
},{timeStamps:true});

const User = mongoose.model('User',userSchema);


const { timeStamp } = require('console');


app.use(express.urlencoded({extended:false}));


app.get("/api/users",async (req,res)=>{
    const allDbusers=await User.find({});
    return res.json(allDbusers);
})

app
.route("/api/users/:id")
.get(async (req,res)=>{ 
    const user= await User.findById(req.params.id);
    return res.json(user);
})
.delete(async (req,res)=>{
        await  User.findByIdAndDelete(req.params.id);
        return res.json({status:"Deleted "});
})
.patch(async (req,res)=>{
    await User.findByIdAndUpdate(req.params.id,{lastName:"Changed"});
    return res.json({status:"Done"})
});


app.post("/api/users", async (req, res) => { // Endpoint to create a new user
    const body=req.body;
    if(
        !body.first_name ||
        !body.last_name ||
        !body.email ||
        !body.gender ||
        !body.job_title){
            return res.status(400).json({msg:"All fields are required"})
        }
    
    const result = await User.create({
        firstName: body.first_name,
        lastName:body.last_name,
        email:body.email,
        gender:body.gender,
        jobTitle:body.job_title,
    });
    console.log("result",result);
    return res.status(201).json({msg:"Success"});
    
});

app.get("/users",async (req,res)=>{
    const allDbusers=await User.find({});
    const html = `
    <ul>
    ${allDbusers.map((user)=> `<li>${user.firstName}- ${user.email}</li>`).join("")}
    </ul>
    `
    return res.send(html);
})



app.listen(port,()=>
    console.log (`Server is running on http://localhost:${port}`));