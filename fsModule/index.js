// import fs module
const fs = require("fs");
// import http module
const http  = require("http");

// create server
const server = http.createServer( async(req,res)=>{
    if(req.url== "/"){
        // rename file
        fs.rename("demo.txt","demoNew.txt",async(error)=>{
            if (error) {
                res.writeHead(400,{"Content-Type":"text/html"});
                res.write("File rename failed");
                res.end();
                
            } else {
                res.writeHead(200,{"Content-Type":"text/html"});
                res.write("File rename sucessfully done");
                res.end();
            }

        })
           
        

    }

})

server.listen(5000,()=>{
    console.log("server is listening at port 5000")
})