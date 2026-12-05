import fs from 'fs'

// //create folder
// const newFolder=fs.mkdir("Task",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("Folder created");
        
//     }
// })

//create student file
// const stfile=fs.writeFile("Task/student.txt","",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("File created");
        
//     }
// })

//apend the data into student.txt
// const insertData=fs.appendFile("Task/student.txt","Name:Sharat",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log("data inserted");
        
//     }
// })

//read the file
// const read=fs.readFile("Task/student.txt",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`read the data ${data}`);
        
//     }
// })

//create backup.txt
// const backupfile=fs.writeFile("Task/backup.txt","",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("File created");
        
//     }
// })

//copy file
// const fileCopy=fs.copyFile("Task/student.txt","Task/backup.txt",(err,data)=>{
//      if(err){
//         throw err
//     }
//     else{
//         console.log("File copied");
        
//     }
// })

//rename file
const renameFile=fs.rename("Task/backup.txt","Task/abx.txt",(err,data)=>{
    if(err){
        throw err
    }
    else{
        console.log(`filename changed`);
        
    }
})