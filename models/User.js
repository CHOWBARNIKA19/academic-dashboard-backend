const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: String, // student | admin | teacher
  studentDataId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  }
});

module.exports = mongoose.model("User", userSchema);