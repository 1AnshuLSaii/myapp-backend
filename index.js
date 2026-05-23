const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const authMiddleware = require("./middleware/auth");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");


const app = express();
// Security headers
app.use(helmet());

// JSON body parser
app.use(express.json());

// Cookie parser (for auth cookies later)
app.use(cookieParser());

// Rate limiting (anti brute-force)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP
  message: "Too many requests, try again later."
});

app.use(limiter);

// DB connect
connectDB();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/auth", authRoutes);

// public route
app.get("/", (req, res) => {
  res.send("🔥 Production Backend Running (JWT + MongoDB)");
});

// protected route
app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected route 🔐",
    user: req.user.id
  });
});

// start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
