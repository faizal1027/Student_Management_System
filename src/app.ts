import express from "express";
import path from "path";

import studentRoutes from "./routes/studentRoutes";
import attendanceRoutes from "./routes/attendanceRoutes";
import marksRoutes from "./routes/marksRoutes";

import authRoutes from "./routes/authRoutes";
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/students", studentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/marks", marksRoutes);

app.use("/api/auth", authRoutes);


//-----

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/login.html"));
});


export default app;
