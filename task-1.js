// prog1.js
const path = require('path');

// __filename and __dirname are built-in in CommonJS
const fullPath = __filename;
const dirName = __dirname;
const fileName = path.basename(fullPath);
const ext = path.extname(fullPath);

console.log('Full path :', fullPath);
console.log('Directory :', dirName);
console.log('File name :', fileName);
console.log('Extension :', ext);
