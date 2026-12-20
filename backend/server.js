const express = require("express");
const http = require("http");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const User = require("./models/User");

const app = express();
app.set("trust proxy", 1);
console.log("TRUST PROXY SETTING:", app.get("trust proxy"));
const server = http.createServer(app);

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
];
// Socket.io configuration
const io = new Server(server, {
    cors: {
        origin: allowedOrigins,
        methods: ["GET", "POST"],
        credentials: true
    }
});
app.set("io", io);
// Middleware
app.use(helmet());


app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
}));

app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/user"));
app.use("/api/messages", require("./routes/message"));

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
    console.log("Authenticated user connected:", socket.userId);
User.findByIdAndUpdate(socket.userId, {
    isOnline: true
}).catch(console.error);
    // Join private room
    socket.join(socket.userId.toString());
    io.emit("userStatusChanged", {
    userId: socket.userId,
    isOnline: true
});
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

    socket.on("disconnect", async () => {
    try {
        const sockets = await io.in(socket.userId).fetchSockets();

        if (sockets.length === 0) {
            await User.findByIdAndUpdate(socket.userId, {
                isOnline: false,
                lastSeen: new Date()
            });
            io.emit("userStatusChanged", {
    userId: socket.userId,
    isOnline: false
});
        }

        console.log("User disconnected:", socket.userId);
    } catch (error) {
        console.error("Error updating offline status:", error);
    }
});
    });
// Connect database and start server
const startServer = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing in .env file");
        }

        await mongoose.connect(process.env.MONGODB_URI);

        console.log("MongoDB Atlas connected successfully!");

        const PORT = process.env.PORT || 5000;

        server.listen(PORT, () => {
            console.log(`Sapphire Chat running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();