const mongoose=require("mongoose")
async function connectDB()
{
    try{
await mongoose.connect(
"mongodb+srv://kritikamudgil10_db_user:JLOfSn4IRwtqakdS@cluster0.v3tyxie.mongodb.net/fullstack?retryWrites=true&w=majority&appName=Cluster0"
)
console.log("mongodb connect")
    }
    catch(err)
    {
        console.log("db connect failed",err)
    }
}
module.exports=connectDB