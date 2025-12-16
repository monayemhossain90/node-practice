// import http module
const http = require("http");

//  create server
const server =  http.createServer(async(req,res)=>{
    if (req.url == "/") {
        res.writeHead(200, {"Content-Type":"text/html"});
        res.write('<h2> This is home page</h2>');
        res.end();
        
    } else if(req.url=="/about") {
        res.writeHead(200,{"Content-Type":"text/html"});
        res.write('<h2> Thisis about page</h2>');
        res.end();
    }

    else if(req.url == "/contact"){

        res.writeHead(200,{"Content-Type":"text/html"})
        res.write('<h2> This is contact page</h2>');
        res.end()
    }

})

// app listening at port 5000
 server.listen(5000 , ()=>{
    console.log("server is listen at 5000")
 })
