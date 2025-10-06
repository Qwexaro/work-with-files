const fs = require('fs')
const path = require('path')

console.log(__dirname)
const dirPath = path.join(__dirname, "backup")

console.log(dirPath)
// check exsists? folder
if(!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath)
}
//read current directory
let count = 0;
const content = fs.readdirSync(dirPath);
console.log(content);

content.forEach((txt) => {
    if(txt.split('.')[1] == "txt") count++;
})
console.log(count);
