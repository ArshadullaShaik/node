console.log('Hello, world!');
const Maths = require('./maths');
/*const os = require('os');
console.log(`Operating System: ${os.type()} ${os.release()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`CPU Cores: ${os.cpus().length}`);
console.log(`Total Memory: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`);
*/

console.log(Maths.addfn(5, 3));
console.log(Maths.subfn(5, 3))