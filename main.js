
const http = require("http");

const server =  http.createServer(async(req,res)=>{
    res.end("hello from server")
})

 server.listen(5000 , ()=>{
    console.log("server is listen at 5000")
 })
