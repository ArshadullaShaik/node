const exp = require('express')
const app = exp()
const PORT = 8000
const users = require("./MOCK_DATA.json")
const mongoose = require("mongoose");

app.use(exp.urlencoded({ extended: false }));
app.use(exp.json());

//app.get("/api/users",(req,res)=>{
  //  const html = `<ul>
    //    ${users.map(user => `<li>${user.first_name}</li>`).join("")}</ul>`
    //res.send(html);
//});


app.get("/api/users",async(req,res)=>{
    const alldbusers = await user.find({});
    return res.json(alldbusers);
});


const useSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
     last_name: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true,
        unique: true
    },
     gender: {
        type: String,
        required: true
    },
        ip_address: {
        type: Number,
        required: true
    },
},{timestamps: true})

const user = mongoose.model("user",useSchema);

mongoose.connect("mongodb://127.0.0.1:27017/Arshaddb")
.then(()=>console.log("mongo db connected"))
.catch((err)=> console.log("Mongo err",err));

app.post("/api/users",async(req,res)=>{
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



app.patch("/api/users",async(req,res)=>{
    await user.findByIdAndUpdate(req.params.id, {email: "Changed"})
    return res.json({status: "update success"})
    
});


app.delete("/api/users",async(req,res)=>{
     await user.findByIdAndDelete(req.params.id)
    return res.json({status: "deletion success"})
});


app.get('/api/users/:id', async(req, res) => {
  const user = await user.findbyId(req.params.id)
  //users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});




app.listen(PORT,()=>console.log("Server started broo"));
