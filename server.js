const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const authRoutes = require("./routes/auth");
const patientRoutes = require("./routes/patient");
const doctorRoutes = require("./routes/doctor");
const uploadRoutes = require("./routes/upload");

const app = express();

/* ---------------- Middleware ---------------- */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ---------------- Static Files ---------------- */

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

/* ---------------- API Routes ---------------- */

app.use("/api/auth", authRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/doctor", doctorRoutes);
app.use("/api/upload", uploadRoutes);

/* ---------------- Database Connection ---------------- */

mongoose.connect("mongodb://127.0.0.1:27017/patientDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("MongoDB Error:", err));

/* ---------------- Home Route ---------------- */

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

/* ---------------- Server ---------------- */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});