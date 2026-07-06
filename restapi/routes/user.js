const express = require('express')
const router = express.router();

//router.get("/",(req,res)=>{
  //  const html = `<ul>
    //    ${users.map(user => `<li>${user.first_name}</li>`).join("")}</ul>`
    //res.send(html);
//});


router.get("/",async(req,res)=>{
    const alldbusers = await user.find({});
    return res.json(alldbusers);
});


router.post("/",async(req,res)=>{
      try{  const newuserresult = await user.create({
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email,
            gender: req.body.gender,
            ip_address: req.body.ip_address,
        });

        return res.status(201).json({msg:"sucess",
            user: newuserresult,
        });
    } catch(error){
        console.error(error);
         return res.status(500).json({
            message: "Internal Server Error",
        });
    }



        //users.push(newuser);
        //res.status(200).json({ message: "success"})
});



router.patch("/",async(req,res)=>{
    await user.findByIdAndUpdate(req.params.id, {email: "Changed"})
    return res.json({status: "update success"})
    
});


router.delete("/",async(req,res)=>{
     await user.findByIdAndDelete(req.params.id)
    return res.json({status: "deletion success"})
});


router.get('//:id', async(req, res) => {
  const user = await user.findbyId(req.params.id)
  //users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

modules.exports = router;