const mongoose = require("mongoose");

async function mongcon(){
return mongoose.connect("mongodb://127.0.0.1:27017/Arshaddb")
.then(()=>console.log("mongo db connected"))
.catch((err)=> console.log("Mongo err",err));}

modules.exports = {
    mongcon
};