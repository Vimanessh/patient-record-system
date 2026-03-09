const express = require("express");
const router = express.Router();
const Doctor = require("../models/doctorModel");

router.post("/add", async(req,res)=>{

const {name,specialization} = req.body

const doctor = new Doctor({
name,
specialization
})

await doctor.save()

res.json({message:"Doctor added"})

})

router.get("/all", async(req,res)=>{

const doctors = await Doctor.find()

res.json(doctors)

})

router.delete("/delete/:id", async(req,res)=>{

await Doctor.findByIdAndDelete(req.params.id)

res.json({message:"Doctor deleted"})

})

module.exports = router