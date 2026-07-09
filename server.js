const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static("public"));

let users = [];
let projects = [];
let tasks = [];
let comments = [];

// Register User
app.post("/register", (req, res) => {
    const user=req.body;
    users.push(user);
    res.json({ 
        message: "Registered Successful" });
   });
// Login
app.post("/login", (req, res) => {
    const{email, password}=req.body;
    const user=users.find(
        u=>u.email==email&&u.password===
        password
    );
    if(user){
        res.json({
            success:true,
            message:"Login Successful"
        });
    }else{
        res.json({
            success:true,
            message:"Invalid Email or Password"
        });
    }
        });
    

// Crate Project
app.post("/projects", (req, res) => {
    projects.push(req.body);
    io.emit("projectAdded", req.body);
    res.json({ message: "Project created successfully" });
});

// Create Task
app.post("/tasks", (req, res) => {
    tasks.push(req.body);
    io.emit("taskAdded", req.body);
    res.json({ message: "Task created successfully" });
});

// Add Comment
app.post("/comments", (req, res) => {
    comments.push(req.body);
    io.emit("commentAdded", req.body);
    res.json({ message: "Comment added successfully" });
});

// Get Data
app.get("/data", (req, res) => {
    res.json({
        users,
        projects,
        tasks,
        comments
    });
});

io.on("connection", (socket) => {
    console.log("User Connected");
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});