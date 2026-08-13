const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();


// ==================== MIDDLEWARE ====================

app.use(cors());
app.use(express.json());


// ==================== TEST ROUTE ====================

app.get("/", (req, res) => {
    res.send("AI Gym Trainer Backend is Running!");
});


app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "Backend connected successfully"
    });
});


// ==================== ROUTES ====================

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");
const workoutRoutes = require("./routes/workout");
const workoutLogRoutes = require("./routes/workoutLog");
const progressRoutes = require("./routes/progress");

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/workout", workoutRoutes);
app.use("/api/workout-log", workoutLogRoutes);
app.use("/api/progress", progressRoutes);

// ==================== MONGODB ====================

mongoose
    .connect(process.env.MONGO_URI)

    .then(() => {

        console.log("MongoDB connected successfully");

        app.listen(5000, () => {

            console.log(
                "Server running on http://localhost:5000"
            );

        });

    })

    .catch((error) => {

        console.error(
            "MongoDB connection failed:",
            error.message
        );

    });