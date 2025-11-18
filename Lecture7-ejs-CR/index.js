const express = require("express");
const app = express();
const PORT = 7000;

app.set("view engine", "ejs");
app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))

let students = [
    {
        id: 1,
        name: "Janvi",
        grId: 8175,
        age: 21,
        course: "FSD"
    },
    {
        id: 2,
        name: "Shreya",
        grId: 8217,
        age: 24,
        course: "FSD"
    },
    {
        id: 3,
        name: "Zeel",
        grId: 8175,
        age: 22,
        course: "UI-UX"
    },
    {
        id: 4,
        name: "Dev",
        grId: 8215,
        age: 26,
        course: "AI-ML"
    },
    {
        id: 5,
        name: "Honey",
        grId: 8174,
        age: 20,
        course: "Cyber Security"
    }
]
app.get("/", (req, res) => {
    res.render('index', {
        stuArr: students
    })
})
app.get("/add-student", (req, res) => {
    res.render('form', {
        editStudent: null
    })
})

app.post("/add-student", (req, res) => {
    let newStudent = req.body
    students.push(newStudent)
    return res.redirect('/')
})

app.get("/delete-student", (req, res) => {
    let stdID = req.query.studentId
    let deleteStudent = students.filter((stdId) => {
        return stdId.id != stdID;
    })
    students = deleteStudent;
    return res.redirect('/')
})

app.get("/edit-student", (req, res) => {
    let stdID = req.query.studentId
    let editStudent = students.find((editId) => {
        return editId.id == stdID;
    })
    
    return res.render('form', {
        editStudent
    })
})

app.post("/edit-student", (req, res) => {
    console.log(req.body.id);
    
    let editStudentId = students.findIndex((editId) => {
        return editId.id == req.body.id
    })
    students[editStudentId] = req.body;
    return res.redirect('/')
})

app.listen(PORT, (err) => {
    if (err) {
        console.log("Server Not Found !");
    }

    console.log(`Server is Running On This Port: ${PORT} `)
})