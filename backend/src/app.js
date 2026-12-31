
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("../routes/auth.routes");
const trackRoutes = require("../routes/track.routes");
const cors = require("cors");


const app = express();
app.use(express.json());
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser())


app.use("/api/auth", authRoutes);
app.use("/api/track", trackRoutes);


module.exports = app;
