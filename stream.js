import fs from 'fs';

// const readData=fs.createReadStream('xyz.txt',{highWaterMark:5});
// readData.on('data',(chunk)=>{
//     console.log("new data");
//     console.log(chunk.toString());
// })

// readData.on('end',()=>{
//     console.log("reading is completed");
    
// })


// const writeData=fs.createWriteStream('abb.txt');
// writeData.write("One\n")
// writeData.write("Two\n")
// writeData.write("Three")

// writeData.end()

// writeData.on('finish',()=>{
//     console.log("Executed");
    
// })


const data=fs.createReadStream('EFG.txt');
const writeData=fs.createWriteStream('newFile.txt');

data.pipe(writeData)
writeData.on('finish',()=>{
    console.log("finished writing the data");
    
})