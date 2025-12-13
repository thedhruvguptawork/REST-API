const express = require('express');
const app = express();
const port = 3000;
const fs=require('fs');
const users=require('./MOCK_DATA.json');
app.use(express.urlencoded({extended:false}));
app.use((req,res,next)=>{
    console.log("Hello from 1");
    req.myusername="dhruv.dev";
    next();
});
app.use((req,res,next)=>{
    console.log("Hello from 2");
    return res.end(`Hello there i m middleware 2 ${req.myusername}`);
    next();
});
app
.route("/api/users/:id")
.get((req,res)=>{ const id=Number(req.params.id);
    const user=users.find((user)  => user.id===id);
    return res.json(user);
})
.delete((req,res)=>{
        const id=Number(req.params.id);
        users.pop(id);
        fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
        return res.json({status:"Deleted "});
    })
})
.patch((req,res)=>{
    return res.json({status:"pending"})
});


app.post("/api/users", (req, res) => { // Endpoint to create a new user
    const body=req.body;
    users.push({...body,id:users.length+1});
    fs.writeFile('./MOCK_DATA.json',JSON.stringify(users),(err,data)=>{
        return res.json({status:"submitted",id:users.length});
    })
    console.log(body);
    
});

app.get("/users",(req,res)=>{
    return res.json(users);
})



app.listen(port,()=>
    console.log (`Server is running on http://localhost:${port}`));