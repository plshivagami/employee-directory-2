import express from "express";
import { getEmployees, getEmployeeById, addEmployee } from "../db/employees.js";

const router = express.Router();
export default router;

// GET /employees → return all employees
router.get("/", (req, res) => {
  res.json(getEmployees());
});

// POST /employees → add new employee
router.post("/", (req, res) => {
  if (!req.body) {
    return res.status(400).send("Request must have a body.");
  }
  const { name } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).send("New employee must have a name.");
  }
  const obj = addEmployee(name.trim());
  res.status(201).json(obj);
});

// GET /employees/random → return a random employee
router.get("/random", (req, res) => {
  const employees = getEmployees();
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.json(employees[randomIndex]);
});

// GET /employees/:id → return employee by ID
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).send("Invalid ID format");
  }

  const employee = getEmployeeById(id); // ✅ correct function name

  if (!employee) {
    return res.status(404).send(`Employee with ID ${id} not found.`);
  }

  res.json(employee);
});
