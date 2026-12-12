
const express = require("express");
const http = require("http");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
require("dotenv").config();


const app = express();
const server = http.createServer(app);

// Socket.io configuration
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});
app.set("io", io);
// Middleware
app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/user"));
app.use("/api/messages", require("./routes/message"));
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

// Test API route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Sapphire Chat API!",
        status: "Server is running",
        database: "Connected"
    });
});

// Socket.io connection

// Authenticate Socket.io connections
io.use((socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
        return next(new Error("Authentication required"));
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        socket.userId = decoded.userId;
        next();
    } catch (error) {
        next(new Error("Invalid authentication token"));
    }
});

// Socket.io connection
io.on("connection", (socket) => {
   
io.on("connection", (socket) => {
    console.log("Authenticated user connected:", socket.userId);

    // Give each user a private room
    socket.join(socket.userId.toString());

    // Typing started
    socket.on("typing", (receiverId) => {
        if (!receiverId) return;

        socket.to(receiverId.toString()).emit("userTyping", {
            userId: socket.userId.toString(),
            isTyping: true
        });
    });

    // Typing stopped
    socket.on("stopTyping", (receiverId) => {
        if (!receiverId) return;

        socket.to(receiverId.toString()).emit("userTyping", {
            userId: socket.userId.toString(),
            isTyping: false
        });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.userId);
    });
});
