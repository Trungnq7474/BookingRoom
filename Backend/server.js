require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const db = require("./config/database.js");

const userRoutes = require("./routes/userRoutes.js");
const roomRoutes = require("./routes/roomRoutes.js");
const toolRoutes = require("./routes/toolRoutes.js");
const bookingRoutes = require("./routes/bookingRoutes.js");
const incidentRoutes = require("./routes/incidentRoutes.js");
const maintenanceRoutes = require("./routes/maintenanceRoutes.js");
const dashboardRoutes = require("./routes/dashboardRoutes.js");

const app = express();
const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/tools", toolRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/incidents", incidentRoutes);
app.use("/api/maintenances", maintenanceRoutes);
app.use("/api/dashboards", dashboardRoutes);

app.get("/", (req, res) => {
    res.send("Backend Đang Hoạt Động !");
});

app.listen(5000, () => {
    console.log("Server đang chạy tại cổng 5000");
});
