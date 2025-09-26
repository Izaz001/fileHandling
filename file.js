const fs = require ('fs');

fs.writeFileSync('./hello.txt', 'Hello, World!');

fs.writeFile('./hello.txt', 'Hey there !', (err)=>{

});

const result = fs.readFileSync('./read.txt', 'utf-8')
    console.log(result);

fs.readFile('./read.txt','utf-8',(err, result)=>{
    if(err){
        console.log("Error", err)
    }else{
        console.log(result)
    }
});

fs.appendFileSync('./hello.txt',  new Date().getDate().toLocaleString());

fs.appendFileSync('./hello.txt' , `${Date.now()} Hey There!\n`);

// fileCopy
fs.copyFileSync('./hello.txt', './copyHello.txt');

fs.unlinkSync('./copyHello.txt');

console.log(fs.statSync('./hello.txt'));

fs.writeFileSync('./app.txt', 'Hello, World!');

fs.writeFile('./const.txt', 'Hello, World!', (err)=>{});

const read = fs.readFileSync('./read.txt', 'utf-8')
console.log(read);

const result = fs.readFile('./read.txt','utf-8', (err, result) => {
    if(err){
        console.log("Error", err)
    }else{
        console.log(result)
    }
});

fs.appendFileSync('./app.txt', `\nThis your time and date ${new Date().toLocaleString()}`);

fs.unlinkSync('./appCopy.txt');

console.log(fs.statSync('./app.txt'));

fs.mkdirSync('myDirectory/subDirectory/thirdFolder', { recursive: true });