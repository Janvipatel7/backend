import express from "express"
import connectDb from "./config/db.js";
import Student from "./models/studentModels.js";
const app = express()
const PORT = 7000;


app.set("view engine", 'ejs')
app.use(express.urlencoded({ extended: true }))
connectDb()

app.get('/', async (req, res) => {
    try {
        const students = await Student.find({})
        res.render('index', {
            students
        })
    } catch (error) {
        console.log(error)
    }
})

app.post('/add-student', async (req, res) => {
    const data = req.body;
    try {
        const newStudent = new Student(data)
        await newStudent.save()
        res.redirect('/')
    } catch (error) {
        console.log(error);
    }
})

app.get('/delete-student', async (req, res) => {
    const Id = req.query.deleteId
    await Student.findByIdAndDelete(Id)
    res.redirect("/")
})

app.get('/edit-student/:id', async (req, res) => {
    try {
        const { id } = req.params
        const std = await Student.findById(id)
        return res.render('edit', {
            std
        })
    }catch (error) {
        console.log(error)
    }
})

app.post('/edit-student/:id' , async (req , res) => {
    const { id } = req.params
    const std = req.body
    await Student.findByIdAndUpdate(id , std)
    return res.redirect("/")
})

app.listen(PORT, (error) => {
    if (error) {
        console.log("Server Is Not Valid")
    }
    console.log(`Serevr is running On this PORT${PORT}`)
})