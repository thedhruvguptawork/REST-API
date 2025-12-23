const express = require("express");
const router = express.Router();

router.get("/",async (req,res)=>{
    const allDbusers=await User.find({});
    return res.json(allDbusers);
})

router
.route("/:id")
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


router.post("/api/users", async (req, res) => { // Endpoint to create a new user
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

router.get("/users",async (req,res)=>{
    const allDbusers=await User.find({});
    const html = `
    <ul>
    ${allDbusers.map((user)=> `<li>${user.firstName}- ${user.email}</li>`).join("")}
    </ul>
    `
    return res.send(html);
})


module.exports=router;