const fsPromises = require('fs').promises;
const path = require('path');

const fileOper = async () =>{
    try{
        const data = await fsPromises.readFile(path.join(__dirname,'./','test.txt'),'utf8');
        console.log(data)
        await fsPromises.writeFile(path.join(__dirname,'promise.txt'),data);
        await fsPromises.appendFile(path.join(__dirname,'./','Promise.txt'),'new way to update');
}catch(err){
    console.error(err);
}
}

fileOper();