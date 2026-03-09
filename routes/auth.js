const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// REGISTER
router.post("/register", async (req, res) => {

const { name, email, password, role } = req.body;

const hashedPassword = await bcrypt.hash(password, 10);

const user = new User({
name,
email,
password: hashedPassword,
role
});

await user.save();

res.json({ message: "User registered successfully" });

});


// LOGIN
router.post("/login", async (req, res) => {

const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
return res.status(400).json({ message: "User not found" });
}

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
return res.status(400).json({ message: "Invalid password" });
}

const token = jwt.sign(
{ id: user._id, role: user.role },
"secretkey"
);

res.json({
message: "Login successful",
token
});

});

module.exports = router;