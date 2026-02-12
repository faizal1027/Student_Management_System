



import { Request, Response } from "express";
import { pool } from "../db/database";

// Add Student (manual ID allowed)
export const addStudent = async (req: Request, res: Response) => {
  try {
    const { id, name, phone, gender, address, dob } = req.body;

    // Validate only Student ID
    if (!id || !name || !phone)
      return res.status(400).json({ message: "ID, name and phone are required" });

    if (!/^\d+$/.test(String(id)))
      return res.status(400).json({ message: "Student ID must be a number" });

    // Prevent duplicate ID
    const exists = await pool.query("SELECT 1 FROM students WHERE id = $1", [id]);
    if ((exists?.rowCount ?? 0) > 0)  // ✅ safe null check
      return res.status(400).json({ message: "Student ID already exists" });

    // Insert with manual ID
    const result = await pool.query(
      `INSERT INTO students (id, name, phone, gender, address, dob)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [id, name, phone, gender, address, dob]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error adding student:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

//  Get All Students
export const getStudents = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get Student By ID
export const getStudentById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM students WHERE id = $1", [id]);
    if (result.rows.length === 0)
      return res.status(404).json({ message: "Student not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching student by ID:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update Student
export const updateStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, phone, gender, address, dob } = req.body;

    const result = await pool.query(
      `UPDATE students 
       SET name=$1, phone=$2, gender=$3, address=$4, dob=$5 
       WHERE id=$6 
       RETURNING *`,
      [name, phone, gender, address, dob, id]
    );

    if (result.rows.length === 0)
      return res.status(404).json({ message: "Student not found" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating student:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

//  Delete Student
export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM students WHERE id = $1", [id]);
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
