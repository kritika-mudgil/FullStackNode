const server=require("http")
server.createServer((req,res)=>{
    res.write("<h1>Welcome to Node js</h1>")
    res.end("")
}).listen(3000,()=>{
    console.log("Server is started.")
})