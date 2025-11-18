const { red } = require("colors");
const express = require("express");
require('colors')
const app = express()
const PORT = 7000

app.set('view engine' , 'ejs')
app.get("/" , (req , res) => {
    return res.render("index")
})

app.get("/about" , (req , res) => {
    return res.render("about")
})

app.listen(PORT , (err) => {
    if(err){
        console.log("Server Not Found...")
    }
    console.log(`Server is Running..... ${PORT}`.bgWhite.red)
})