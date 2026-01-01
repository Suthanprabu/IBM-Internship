const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// --- Middleware ---
app.use(cors());
app.use(bodyParser.json());

// --- 1. DATA STORAGE (In-Memory Array) ---
let students = [
    { id: 1, name: "suthan", dept: "ECE", age: 21 },
    { id: 2, name: "sakthivel", dept: "CSE", age: 21 },
    { id: 3, name: "Suriya", dept: "Mechanical", age: 23 },
    { id: 4, name: "Rajesh", dept: "ECE", age: 20 }
];

// --- 2. READ (GET Request) ---
app.get('/students', (req, res) => {
    res.json(students);
});

// --- 3. CREATE (POST Request) ---
app.post('/students', (req, res) => {
    const newStudent = req.body;

    if (!newStudent.name || !newStudent.dept) {
        return res.status(400).json({ msg: "Please include name and department" });
    }

    // Auto-generate ID based on the last student's ID
    const lastId = students.length > 0 ? students[students.length - 1].id : 0;
    newStudent.id = lastId + 1;
    
    students.push(newStudent);
    res.json(students);
});

// --- 4. UPDATE (PUT Request) ---
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id); 
    const updatedData = req.body; 

    const index = students.findIndex(student => student.id === id);

    if (index !== -1) {
        // Merge existing data with new data
        students[index] = { ...students[index], ...updatedData };
        res.json(students); 
    } else {
        res.status(404).json({ message: "Student not found!" });
    }
});

// --- 5. START SERVER ---
// FIXED: Added backticks (`) for the template literal string
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});