import express from "express";
import dotenv from "dotenv"
import { connectdb } from "./config/connectdb.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoute.js";

dotenv.config()
const port = process.env.PORT
const app = express()
app.use(express.json())
app.use(cookieParser())

app.use("/apiv1/auth", authRouter)

app.get("/", (req, res) => {
    res.send("Hello From Backend")
})

app.listen(port, () => {
console.log(`Server is running on the ${port}`)
connectdb()
})