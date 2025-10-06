const express=require("express")
const app=express()
const data=require("./data")

app.use(express.json())


app.get("/users",(req,res)=>{
    res.json({
        message:"User added successfully",
        data:data.users,
        time:new Date().toLocaleDateString()
    })
})

app.listen(3008,()=>{
    console.log("Server is started.")
})