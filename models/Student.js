const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  rollNo: String,
  department: String,
  year: Number,
  attendance: Number,
  cgpa: Number,
  projects: Number,
  competitions: Number,

  academicGrowth: [
    {
      sem: String,
      gpa: Number
    }
  ],

  projectGrowth: [
    {
      month: String,
      projects: Number,
      competitions: Number
    }
  ]
});

module.exports = mongoose.model("Student", studentSchema);