const express = require("express");
const router = express.Router();
const Record = require("../models/recordModel");

// ADD PATIENT
router.post("/add", async (req, res) => {

const { name, age, disease } = req.body;

const newPatient = new Record({
name,
age,
disease
});

await newPatient.save();

res.json({message:"Patient added"});

});


// GET ALL PATIENTS
router.get("/all", async (req,res)=>{

const patients = await Record.find();
res.json(patients);

});


// SEARCH PATIENT
router.get("/search/:name", async(req,res)=>{

const patients = await Record.find({
name: {$regex:req.params.name, $options:"i"}
})

res.json(patients);

});


// DELETE PATIENT
router.delete("/delete/:id", async(req,res)=>{

await Record.findByIdAndDelete(req.params.id);

res.json({message:"Patient deleted"});

});


// UPDATE PATIENT
router.put("/update/:id", async(req,res)=>{

const {name,age,disease} = req.body;

await Record.findByIdAndUpdate(req.params.id,{
name,
age,
disease
})

res.json({message:"Patient updated"});

});

module.exports = router;