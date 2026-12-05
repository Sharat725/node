import { error } from 'console'
import fs from 'fs'
 
// console.log(fs);

// const readSync=fs.readFileSync("data.txt")
// console.log(readSync);

//reading file Sysncronusly
// const readSync=fs.readFileSync("data.txt","utf-8")
// console.log("Start");
// console.log(readSync);
// console.log("end");


//reading file asyncronusly
// const readAsync=fs.readFile("data.txt","utf-8",(error,data)=>{
//     if(data){
//         console.log(data);    
//     }
//     if(error){
//         console.log(error);    
//     }
// })
// console.log("Start");
// console.log("end");

//writing file sync
// const writedata=fs.writeFileSync("abc.txt","Hi Joshi")
// console.log("Start");
// console.log(writedata);
// console.log("end");

//writing file Async
// const writedataAsync=fs.writeFile("pqr.txt","Hi Pritien",(error,data)=>{
//     if(data){
//         console.log(data);
        
//     }
//     if(error){
//         console.log(error);
        
//     }
// })
// console.log("Start");
// console.log("end");

//append text sync
// console.log("Start");

// const add=fs.appendFileSync("abc.txt","\nHi Genten",(error,data)=>{
//     if(error){
//         console.log(error);
        
//     }
//     if(data){
//         console.log(data);
        
//     }
// })
// console.log(add);

// console.log("End");


//apend text async
// console.log("Start");

// const addAsync=fs.appendFile("abc.txt","Hi Hello",(error,data)=>{
//     if(error){
//         console.log(error);
        
//     }
//     if(data){
//         console.log(data);
        
//     }
// })
// console.log(addAsync);

// console.log("End");

//delete the file
// const del=fs.unlink("pqr.txt",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`file is deleted`);
        
//     }
// })

//coping the content from one file to anotherfile
// const transfer=fs.copyFile("data.txt","abc.txt",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log(`data is copied ${data}`);
        
//     }
// })


//rename the file
// const rename=fs.rename("abc.txt","EFG.txt",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log(`file name changed`);
        
//     }
// })



//new folder creation
// const folderCreation=fs.mkdir("student",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`folder created`);
        
//     }
// })


//new file creation
// const newFile=fs.writeFile("student/st.txt","Hi welcome",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`file created`);
        
//     }
// })


//delete the file
// const del=fs.unlink("student/st.txt",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`file is deleted`);
        
//     }
// })


// remove directory or folder
const removeFolder=fs.rmdir("student",(err,data)=>{
    if(err){
        throw err
    }
    else{
        console.log("Directory removed");
        
    }
})