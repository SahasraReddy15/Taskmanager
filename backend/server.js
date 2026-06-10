const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");
const Task = require("./models/Task");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/taskdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("Server Running");
});

/* REGISTER USER */
app.post("/register", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();

        res.json({
            message: "User Registered"
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

/* LOGIN USER */
app.post("/login", async (req, res) => {
    try {
        const user = await User.findOne({
            email: req.body.email,
            password: req.body.password
        });

        if (user) {
            res.json({
                message: "Login Success"
            });
        } else {
            res.status(401).json({
                message: "Invalid Credentials"
            });
        }
    } catch (error) {
        res.status(500).json(error);
    }
});

/* CREATE TASK */
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task(req.body);

        await task.save();

        res.json(task);
    } catch (error) {
        res.status(500).json(error);
    }
});

/* GET ALL TASKS */
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();

        res.json(tasks);
    } catch (error) {
        res.status(500).json(error);
    }
});

/* UPDATE TASK */
app.put("/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(task);
    } catch (error) {
        res.status(500).json(error);
    }
});

/* DELETE TASK */
app.delete("/tasks/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);

        res.json({
            message: "Task Deleted"
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});