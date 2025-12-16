// import fs module
const fs = require("fs");
// import http module
const http  = require("http");

// create server
const server = http.createServer( async(req,res)=>{
    if(req.url== "/"){
        fs.readFile('home.html', function(error,data){
            // send response through header
            res.writeHead(200,{"Content-Type":"text/html"})
            // send response in body
            res.write(data);
            // end response
            res.end();

        })

    }

})

server.listen(5000,()=>{
    console.log("server is listening at port 5000")
})