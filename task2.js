import fs from 'fs'

//create file
// const newFile=fs.writeFile("employee.txt","Name:Sharat,\n Id:755, \n Salary:75K",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("File created");
        
//     }
// })

//read and display
// const read=fs.readFile("employee.txt",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`read the data ${data}`);
        
//     }
// })

//append dept. info
// const insertData=fs.appendFile("employee.txt","\n dept:IT",(err,data)=>{
//     if(err){
//         throw err
//     }else{
//         console.log(`data inserted`);
        
//     }
// })

//create copyemployee file
// const copyFile=fs.writeFile("copyemployee.txt","",(err,data)=>{
//     if(err){
//         throw err
//     }
//     else{
//         console.log("File created");
        
//     }
// })

//copy data file 
const fileCopy=fs.copyFile("employee.txt","copyemployee.txt",(err,data)=>{
    if(err){
        throw err
    }
    else{
        console.log("File copied");
        
    }
})
