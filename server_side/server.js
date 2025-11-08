const express=require("express")
const app=express()
const dbconnection=require("./config/dbconnection")
const dotenv=require("dotenv").config()
const router=require("./routes/route")
const crouter=require("./routes/catgroute")
const srouter=require("./routes/supplroute")
const prouter=require("./routes/productroute")
const cors=require("cors")
app.use(cors({origin: 'http://localhost:5173' , credentials: true
}))

dbconnection()


app.set("views engine","ejs")
app.get("/",(req,res)=>{
    res.send("hi")
})


app.use(express.json())


app.use("/users",router)


app.use("/category",crouter)


app.use("/supplier",srouter)


app.use("/product",prouter)


app.listen(3000)
