import express from "express"
import connectDb from "./config/db.js";
import Student from "./models/studentModels.js";
const app = express()
const PORT = 7000;


app.set("view engine" , 'ejs')
app.use(express.urlencoded({extended : true}))
connectDb()

app.get('/' , (req , res) => {
    res.render('index')
})

app.post('/add-student' , async(req , res) => {
    const data = req.body;
    const newStudent = new Student(data)
    await newStudent.save()
    res.redirect('/')
})

app.listen(PORT , (error) => {
   if(error) {
    console.log("Server Is Not Valid")
   }
   console.log(`Serevr is running On this PORT${PORT}`)
})