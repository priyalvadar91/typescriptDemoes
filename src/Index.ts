import * as http from "http";
 
const port =3000;

const server =http.createServer((req,res)=>{
res.end("hello from typescript")
})

server.listen(port,()=>{})