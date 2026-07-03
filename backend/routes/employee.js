import express from "express";
import Employee from "../model/Employee.js";

const router = express.Router();

/* =========================
   GET ALL / FILTER
========================= */
router.get("/", async (req, res) => {
  try {
    const { department } = req.query;

    let employees;

    if (department) {
      employees = await Employee.find({
        department: { $regex: new RegExp(`^${department}$`, "i") }
      });
    } else {
      employees = await Employee.find();
    }

    res.json(employees);
  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   SEARCH BY NAME
========================= */
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;

    if (!name) {
      return res.status(400).json({
        message: "Please provide name"
      });
    }

    const employees = await Employee.find({
      name: { $regex: name, $options: "i" }
    });

    res.json(employees);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   GET BY ID
========================= */
router.get("/:id", async (req, res) => {
  try {

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json(employee);

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   POST
========================= */
router.post("/", async (req, res) => {
  try {

    const employee = await Employee.create(req.body);

    res.status(201).json({
      message: "Employee added successfully",
      employee
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   PUT
========================= */
router.put("/:id", async (req, res) => {
  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee updated successfully",
      employee
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   PATCH
========================= */
router.patch("/:id", async (req, res) => {
  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee updated successfully",
      employee
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
});

/* =========================
   DELETE
========================= */
router.delete("/:id", async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.json({
      message: "Employee deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});

export default router;