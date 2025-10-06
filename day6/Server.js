const express=require("express")

const {User}=require("./models")
const connectDB = require("./db")

const app=express()
app.use(express.json())
//connect to db
connectDB()
app.post("/users",async(req,res)=>{
try{
const user=new User(req.body)
await user.save()
res.json({
    message:"successful loaded",
    data:user
})
}
catch(err){
    res.json({
        message:"not successful"
   })

}
})
app.get("/users",async(req,res)=>{
    try{
        const user=await User.find()
        res.json({
            data:user
        })
    }
    catch(err)
    {
        console.log(err)
    }
})
app.delete("/users/:id",async(req,res)=>{
    try{
        const user=await User.findByIdAndDelete(req.params.id)
        if(!user){
            return res.status(404).json({
                message:"user not found"
            })
        }
        res.json({
            message:"Deleted successfully",
            data:user
        })

    }catch(err){
        console.log(err)
    }
})
    
         
app.listen(4000,()=>{
console.log("server running at port 4000")
})
