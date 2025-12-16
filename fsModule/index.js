// import fs module
const fs = require("fs");
// import http module
const http  = require("http");

// create server
const server = http.createServer( async(req,res)=>{
    if(req.url== "/"){
        // write file async
        fs.writeFile('demo.txt',"Hello World", function(error){
            if (error) {
            // send response through header
            res.writeHead(400,{"Content-Type":"text/html"})
            // send response in body
            res.write("Read file failed");
            // end response
            res.end();
                
            } else {
                     // send response through header
            res.writeHead(200,{"Content-Type":"text/html"})
            // send response in body
            res.write("Read file sucessfully");
            // end response
            res.end();
                
            }

        })

        

    }

})

server.listen(5000,()=>{
    console.log("server is listening at port 5000")
})