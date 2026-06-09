console.log('hellow world')

//console.log(global)
const Os = require('os');
console.log(Os.type())
console.log(Os.version())

const {add,subtract,divide,multiply} = require('./math');

console.log(divide(99,908))