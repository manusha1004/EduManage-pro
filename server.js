const express = require("express");
require("dotenv").config();
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err.message);
    } else {
        console.log("MySQL Connected Successfully!");
    }
});

app.get("/api/status", (req, res) => {
    res.json({ message: "EduManage Pro is running!" });
});

app.get("/api/students", (req, res) => {
    db.query("SELECT * FROM students", (err, results) => {
        if (err) return res.status(500).json(err.message);
        res.json(results);
    });
});

app.post("/api/students", (req, res) => {
    const { name, email, course, phone } = req.body;

    const sql = "INSERT INTO students (name, email, course, phone) VALUES (?, ?, ?, ?)";

    db.query(sql, [name, email, course, phone], (err, result) => {
        if (err) return res.status(500).json(err.message);
        res.json({ message: "Student Registered Successfully!" });
    });
});
// UPDATE STUDENT
// UPDATE STUDENT
app.put("/api/students/:id", (req, res) => {
    const { name, email, course, phone } = req.body;
    const id = req.params.id;

    if (!name || !email || !course || !phone) {
        return res.status(400).json({
            message: "All fields are required!"
        });
    }

    const sql = `
        UPDATE students
        SET name = ?, email = ?, course = ?, phone = ?
        WHERE id = ?
    `;

    db.query(sql, [name, email, course, phone, id], (err, result) => {
        if (err) {
            console.log("Update Error:", err);
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student ID not found!"
            });
        }

        res.json({
            message: "Student updated successfully!"
        });
    });
});