const server=require("http")
server.createServer((req,res)=>{
    res.write("<h2> Hello World</h2>")
}).listen(6000,()=>{
    console.log("server started")
})