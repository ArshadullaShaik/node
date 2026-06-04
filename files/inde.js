const fs = require('fs');
const path = require('node:path'); 
fs.readFile('./test.txt', (err,data)=>{
    if (err) throw err;
    console.log(data.toString());
})
//the above function is async function which takes time to process
console.log('Hello.....eww');
console.log(path.join(__dirname,'./','newfile.txt'))

fs.writeFile(path.join(__dirname,'./','newfile.txt'),'what should i write',(err)=>{
    if(err) throw err;
    console.log('written');
})

fs.appendFile(path.join(__dirname,'./','newfile.txt'),'\n \n file is updating',(err)=>{
    if(err) throw err;
    console.log('updated succwess');
})
process.on('uncaughtExecption',err => {
    console.error(`there was error hero : ${err}`);
    process.exit(1);
})

//file.rename exists the same way in it 2nd argument is the path.join new file name 