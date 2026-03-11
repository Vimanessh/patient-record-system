const express = require("express");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const patientRoutes = require("./routes/patient");
const doctorRoutes = require("./routes/doctor");
const uploadRoutes = require("./routes/upload");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/upload", uploadRoutes);   

mongoose.connect("mongodb://127.0.0.1:27017/patientDB")
.then(()=>console.log("MongoDB Connected"));

app.get("/", (req, res) => {
  res.send("Patient Record Management System API is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
