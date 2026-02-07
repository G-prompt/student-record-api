const express = require("express");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/students", studentRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Student Record API is running 🚀");
});


module.exports = app;
