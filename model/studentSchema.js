const mongoose = require("mongoose");
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minLength: 3,
      maxLength: 22,
    },
  },
  { timestamps: true },
);
const studentModel = mongoose.model("Sample", studentSchema);
module.exports = { studentModel };
