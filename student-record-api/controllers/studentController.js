const { v4: uuidv4 } = require("uuid");
const students = require("../data/students");

// Add student
exports.addStudent = (req, res) => {
    const { name, matricNo, department, level } = req.body;

    if (!name || !matricNo || !department || !level) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const newStudent = {
        id: uuidv4(),
        name,
        matricNo,
        department,
        level
    };

    students.push(newStudent);
    res.status(201).json(newStudent);
};

// Get all students
exports.getStudents = (req, res) => {
    res.json(students);
};

// Get single student
exports.getStudentById = (req, res) => {
    const student = students.find(s => s.id === req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.json(student);
};

// Update student
exports.updateStudent = (req, res) => {
    const student = students.find(s => s.id === req.params.id);

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, matricNo, department, level } = req.body;

    student.name = name || student.name;
    student.matricNo = matricNo || student.matricNo;
    student.department = department || student.department;
    student.level = level || student.level;

    res.json(student);
};

// Delete student
exports.deleteStudent = (req, res) => {
    const index = students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: "Student not found" });
    }

    students.splice(index, 1);
    res.json({ message: "Student deleted successfully" });
};
