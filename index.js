import express from "express";
import mongoose from "mongoose";
import studentRouter from "./routes/studentrouter.js";
import userRouter from "./routes/userRouter.js";
import jwt from "jsonwebtoken";
import productRouter from "./routes/productRouter.js";

const app = express()

app.use(express.json())

app.use(

  (req,res,next)=>{



    const token = req.header("Authorization")?.replace("Bearer ","")
    console.log(token)

    if(token != null){
      jwt.verify(token,"jwt-secret" , (error,decoded)=>{

        if(!error){
          req.user = decoded   
          console.log(decoded)     
        }

      })
    }

    next()

  }

)


const connectionString = "mongodb+srv://admin:123@cluster0.zxvtttc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(connectionString).then(
    () => {
        console.log("Database connected Successfully")
    }
).catch(
    () => {
        console.log("Database connection failed")
    }
)

app.use("/students", studentRouter)
app.use("/users", userRouter)
app.use("/products",productRouter)

app.listen(5000, () => {
    console.log("Server is running on port 5000")
}
)



