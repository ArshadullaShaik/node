const fs = require('fs');

fs.readFile('./test.txt', (err,data)=>{
    if (err) throw err;
    console.log(data.toString());
})


process.on('uncaughtExecption',err => {
    console.error('there was error hero')
})
