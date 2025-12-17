// import fs module
const fs = require("fs");
// import http module
const http  = require("http");

// create server
const server = http.createServer( async(req,res)=>{
    if(req.url== "/"){
        // delete file async system

        fs.unlink("demoNew.txt",async(error)=>{
          if (error) {
              res.writeHead(400,{"Content-Type":"text/html"});
            res.write("file removed failed");
            res.end();
            
          } else {
                 res.writeHead(200,{"Content-Type":"text/html"});
            res.write("file removed sucess");
            res.end();
            
          }
        })
       
    }

})

server.listen(5000,()=>{
    console.log("server is listening at port 5000")
})