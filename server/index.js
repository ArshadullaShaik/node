const http = require('node:http');
const fs = require('fs');
const url = require('url');
const exp = require('express');
const app = exp();
app.get("/",(req, res)=>{
    return res.send("Hello this is the home. My home ok ? ")
});
app.get("/about",(req, res)=>{
    return res.send("Hello this is the about page. My about page ok ? ")
});
app.listen(3000,(req,res)=>{
    console.log("Server runing at port 3000")
});


/*function myhandler(req,res){
    const log = `${Date.now()}:${req.url}:${req.method}: New request\n`;
    const parse = url.parse(req.url,true);
    console.log(parse.pathname);
    fs.appendFile("log.txt",log,(err,data)=>
        {switch(parse.pathname){
            case "/":
                res.end("Homepage");
                break;
            case "/signup": 
                if(req.method=="GET") res.end("This is a signup form");
                    else if(req.method=="POST")
                {//db query
                    res.end("success");}
                break;
            case "/aboutme":
                const user = parse.query.user;
                res.end(`Hi ${user}`);
                break;
            default:
                res.end("4000000004")

        }});
        
}
const createserver = http.createServer(myhandler);*/
//createserver.listen(8000,()=>console.log("what am i doing"));