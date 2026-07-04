const exp = require('express')
const app = exp()
const PORT = 8000
const users = require("./MOCK_DATA.json")

app.get("/api/users",(req,res)=>{
    const html = `<ul>
        ${users.map(user => `<li>${user.first_name}</li>`).join("")}</ul>`
    res.send(html);
});

app.post("/api/users",(req,res)=>{
        const newuser = {
            id: users.lenght +1,
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email,
            gender: req.body.gender,
            ip_address: req.body.ip_address,
        }
        users.push(newuser);
        res.status(200).json({ message: "success"})
});



app.patch("/api/users",(req,res)=>{
    const html = `<ul>
        ${users.map(user => `<li>${user.first_name}</li>`).join("")}</ul>`
    res.send(html);
});


app.put("/api/users",(req,res)=>{
    const html = `<ul>
        ${users.map(user => `<li>${user.first_name}</li>`).join("")}</ul>`
    res.send(html);
});


app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});




app.listen(PORT,()=>console.log("Server started broo"));
