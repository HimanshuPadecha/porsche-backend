import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()
console.log(process.env.CORS_ORIGIN);

app.use(cors({
   origin:process.env.CORS_ORIGIN,
    credentials:true
}))

app.use(express.json({limit:"16kb"}))

app.use(express.urlencoded({extended:true,limit:"16kb"}))

app.use(express.static("public"))

app.use(cookieParser())

import userRouter from "./routes/user.routes.js"
import adminRoute from "./routes/admin.routes.js"
import carRoute from "./routes/car.routes.js"


app.use("/api/v1/users",userRouter)
app.use("/api/v1/admin",adminRoute)
app.use("/api/v1/car",carRoute)


export {app}
