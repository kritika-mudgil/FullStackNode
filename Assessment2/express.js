const express=require("express")
const app=express()
const data=require("./data")

app.use(express.json())

app.get("/books/:id",(req,res)=>{
    const id=parseInt (req.params.id)
    const book=data.books.find(u=>u.id===id)
    if(book){
        res.json({
            message:"successfully found",
            data:book
        })
    }
    else{
        res.json({
            message:"not found",
            status:404
        })
    }
})

app.delete("/books/:id",(req,res)=>{
    const id=parseInt(req.params.id)
    const index=data.books.findIndex(u=>u.id===id)
    if(index==-1){
        const deletedbook=data.books.splice(index,1)
        res.json({
            message:"deleted successfully",
            data:deletedbook[0]
        })
    }
    else{
        res.json({
            message:"not deleted"
        })
    }
})
app.post("/books",(req,res)=>{
    const new_data=req.body
    data.books.push(new_data)
    res.json({
        message:"data successfully loaded",
        data:data.books,
        time:new Date().toLocaleString()
    })
 })

 
app.put("/books/:id/issue", (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.books.findIndex(u => u.id === id)

    if (index !== -1) {
        data.books[index].status = "issued";
        res.json({
            message: "book issued successfully",
            data: data.books[index]
        })
    } else {
        res.status(404).json({
            message: "book not found"
        })
    }
})


app.put("/books/:id/return", (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.books.findIndex(u => u.id === id)

    if (index !== -1) {
        data.books[index].status = "available"
        res.json({
            message: "book returned successfully",
            data: data.books[index]
        })
    } else {
        res.status(404).json({
            message: "book not found"
        })
    }
})

app.listen(7000,()=>{
    console.log("server started")
})