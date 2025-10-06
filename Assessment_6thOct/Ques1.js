const server=require("http")
server.createServer((req,res)=>{
    res.write("<h2> Hello Node</h2>")
}).listen(3000,()=>{
    console.log("server started")
})