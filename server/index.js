import express from "express"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors(
    {

   origin: [
  "http://localhost:5174",
  "http://localhost:5173",
  "http://localhost:5147",  // ← THIS IS MISSING
  "http://localhost:3000",
  "http://68.183.91.248:5147"
],

    credentials:true,
    // methods:["GET","POST"],
    // allowedHeaders:["Content-Type","Authorization"]
    }
))




app.get("/api/message",(req,res)=>{
    res.json({message:"Hello message from te server side"})
})

const port = 4000
app.listen(port,"0.0.0.0",()=>{
    console.log(`Server is running at http://localhost:${port}`);
    
})