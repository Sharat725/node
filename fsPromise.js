import fs from 'fs/promises'

// console.log("start");
// fs.writeFile('abc.txt','utf-8').then((data)=>{
//     console.log(data);
    
// }).catch((err)=>{
//     console.log(err);
    
// })
// console.log("end");


//multiple async
fs.writeFile('xyz.txt',"student:naveen").then((data)=>{
    console.log("file created");
    
    return fs.readFile('xyz.txt','utf-8')
}).then((data)=>{
    console.log(`file read ${data}`);
    
    return fs.appendFile('xyz.txt',"Place:Hubli")
}).then((data)=>{
    console.log("new data added");

    return fs.readFile('xyz.txt','utf-8')
    
}).then((data)=>{
    console.log(`new data is ${data}`);
    
})