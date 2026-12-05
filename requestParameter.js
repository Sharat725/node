import http from 'http';
const port=3000;

let student=[
    {
        id:1,name:"Harish",course:"java"
    },
    {
        id:2,name:"Manish",course:"JS"
    },
    {
        id:3,name:"Karish",course:"MERN"
    }
]
const server=http.createServer((req,res)=>{

})

server.listen(port,()=>{
    console.log(`server is running in ${port}`);
    
})