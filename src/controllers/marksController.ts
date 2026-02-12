import { Request, Response } from "express";
import { pool } from "../db/database";

// Add Mark
export const addMark = async (req: Request, res: Response) => {
  try {
    const { student_id, tamil, english, maths, science, social, total, grade, result } = req.body;
    const resultQuery = await pool.query(
      `INSERT INTO marks (student_id, tamil, english, maths, science, social, total, grade, result)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
      [student_id, tamil, english, maths, science, social, total, grade, result]
    );
    res.json(resultQuery.rows[0]);
  } catch (err) {
    console.error("Error adding mark:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

//  Get All Marks
export const getMarks = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT m.id, s.name AS student_name, m.student_id, 
             m.tamil, m.english, m.maths, m.science, m.social, 
             m.total, m.grade, m.result
      FROM marks m
      JOIN students s ON m.student_id = s.id
      ORDER BY m.id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching marks:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update Mark
export const updateMark = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { tamil, english, maths, science, social, total, grade, result } = req.body;

    const resultQuery = await pool.query(
      `UPDATE marks
       SET tamil=$1, english=$2, maths=$3, science=$4, social=$5,
           total=$6, grade=$7, result=$8
       WHERE id=$9 RETURNING *`,
      [tamil, english, maths, science, social, total, grade, result, id]
    );

    res.json(resultQuery.rows[0]);
  } catch (err) {
    console.error("Error updating mark:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete Mark
export const deleteMark = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM marks WHERE id = $1", [id]);
    res.json({ message: "Mark deleted successfully" });
  } catch (err) {
    console.error("Error deleting mark:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
