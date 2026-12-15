const express=require("express")
const dotenv=require("dotenv")
const app=express()
dotenv.config()
app.listen(() => {
    console.log(`Server is running at port ${process.env.PORT}`)
})