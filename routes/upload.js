const express = require("express");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const router = express.Router();

// Uploads folder path
const uploadPath = path.join(__dirname, "..", "uploads");

// Ensure uploads folder exists
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

let reports = [];

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });


// Upload report
router.post("/", upload.single("report"), (req, res) => {

    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    const patientName = req.body.patientName;
    const file = req.file.filename;

    const newReport = {
        id: Date.now().toString(),
        patientName,
        file
    };

    reports.push(newReport);

    res.json({ message: "File uploaded successfully", file });

});


// Get all uploaded reports
router.get("/all", (req, res) => {
    res.json(reports);
});


// Delete report
router.delete("/delete/:id", (req, res) => {

    const id = req.params.id;

    const reportIndex = reports.findIndex(r => r.id === id);

    if (reportIndex === -1) {
        return res.status(404).json({ message: "Report not found" });
    }

    const report = reports[reportIndex];

    // delete file from uploads folder
    const filePath = path.join(uploadPath, report.file);

    if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }

    // remove from array
    reports.splice(reportIndex, 1);

    res.json({ message: "Report deleted successfully" });

});

module.exports = router;