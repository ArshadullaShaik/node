const exp = require('express')
const app = exp()
const PORT = 8000
const users = require("./MOCK_DATA.json")


app.use(exp.urlencoded({ extended: false }));
app.use(exp.json());









app.listen(PORT,()=>console.log("Server started broo"));
