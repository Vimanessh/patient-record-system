const mongoose = require("mongoose")

const DocumentSchema = new mongoose.Schema({

patientName:String,
file:String

})

module.exports = mongoose.model("Document",DocumentSchema)