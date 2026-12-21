const express = require("express");
const { studentModel } = require("../model/studentSchema");

const router = express.Router();
router.get("/getAllStudents", async (req, res) => {
  try {
    const getData = await studentModel.find();
    res.status(200).json({
      AllStudentNames: getData,
    });
  } catch (err) {
    res.status(500).json({
      message: "Error getallStudent",
      error: err.message,
    });
  }
});
router.post("/addStudents", async (req, res) => {
  try {
    const { name } = req.body;
    const data = await studentModel.create({ name });
    res.status(201).json({
      message: "Student added successfully",
      student: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding student",
      error: error.message,
    });
  }
});
//

router.put("/updateStudents/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const data = await studentModel.findByIdAndUpdate(
      id,
      { name },
      { new: true, runValidators: true },
    );

    if (!data) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating student",
      error: error.message,
    });
  }
});

router.delete("/deleteStudents", async (req, res) => {
  try {
    const { name } = req.body;
    const data = await studentModel.findOneAndDelete({ name: name });
    if (!data) {
      return res.status(404).json({
        message: "Student not found",
      });
    }
    res.status(200).json({
      message: "Student deleted successfully",
      student: data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error adding student",
      error: error.message,
    });
  }
});
module.exports = router;
