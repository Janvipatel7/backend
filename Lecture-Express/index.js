const express = require("express")
const app = express();
const PORT = 7000

app.get("/" , (req , res) => {
    return res.send("Welcome To My Home Page..")
})

app.get("/about" , (req , res) => {
    return res.send(`Welcome To My About Page... , Name : ${req.query.name}`)
})

app.listen(PORT , () => {
    console.log(`Server is running on this port : ${PORT}`)
})