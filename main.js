const fs = require('fs')
const path = require('path')

console.log(__dirname)
const dirPath = path.join(__dirname, "new_folder\\new_floder")
// check exsists? folder
if(!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath)
}
// read current directory
const content = fs.readdirSync(__dirname)
console.log(content)

// check exsists? file
if(!fs.existsSync("text.txt")) {
   fs.writeFileSync("text.txt", "data") 
}

// read in file
const fileContent = fs.readFileSync("text.txt", 'utf-8');
console.log(fileContent)

// fs.unlinkSync("text.txt") // delete a file

// fs.rmdirSync("new_folder\\new_floder") // delete folder

fs.renameSync("text.txt", "new.txt"); //rename file

fs.readFile("info.txt", 'utf-8', (err, data) => {
    if(err) {
        console.error(err);
    }
    console.log(data);
});

fs.writeFile("info.txt", "Новые значения", (err) => {
    if(err) {console.log(err); return;}
    console.log("Успешно, данные записаны!");
})

console.log("Работа продолжается")

fs.stat("new_folder", (err, stat) => {
    if(err) {
        console.log(err); return;
    }
    console.log(`Это файл? ${ stat.isFile() }`);
    console.log(`Это деректория? ${ stat.isDirectory() }`);
    console.log(`Размер: ? ${ stat.size }`);
    console.log(`Дата создания: ${ stat.birthtime }`);
    console.log(`Дата последнего изменения: ${stat.mtime}`);
})