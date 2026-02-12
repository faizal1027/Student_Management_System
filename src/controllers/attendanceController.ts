import { Request, Response } from "express";
import { pool } from "../db/database";

// Add Attendance (record each day separately)
export const addAttendance = async (req: Request, res: Response) => {
  try {
    const { student_id, status } = req.body;

    if (!student_id || !status)
      return res.status(400).json({ message: "Student ID and status required" });

    await pool.query(
      "INSERT INTO attendance (student_id, status) VALUES ($1, $2)",
      [student_id, status]
    );

    res.json({ message: "Attendance recorded successfully" });
  } catch (err) {
    console.error("Error adding attendance:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get Attendance (total present & absent per student + latest record)
export const getAttendance = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT 
        s.id AS student_id,
        s.name AS student_name,
        COALESCE(SUM(CASE WHEN a.status='Present' THEN 1 ELSE 0 END), 0) AS total_present,
        COALESCE(SUM(CASE WHEN a.status='Absent' THEN 1 ELSE 0 END), 0) AS total_absent,
        (SELECT id FROM attendance a2 WHERE a2.student_id = s.id ORDER BY a2.id DESC LIMIT 1) AS latest_attendance_id,
        (SELECT status FROM attendance a2 WHERE a2.student_id = s.id ORDER BY a2.id DESC LIMIT 1) AS latest_status
      FROM students s
      LEFT JOIN attendance a ON s.id = a.student_id
      GROUP BY s.id, s.name
      ORDER BY s.id;
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching attendance:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update Attendance (edit latest record instead of inserting new one)
export const updateAttendance = async (req: Request, res: Response) => {
  try {
    const { student_id, status } = req.body;

    if (!student_id || !status)
      return res.status(400).json({ message: "Student ID and status required" });

    // Find the latest attendance record for this student
    const latest = await pool.query(
      "SELECT id FROM attendance WHERE student_id = $1 ORDER BY id DESC LIMIT 1",
      [student_id]
    );

    if (latest.rows.length === 0) {
      // If no record found, insert a new one
      await pool.query(
        "INSERT INTO attendance (student_id, status) VALUES ($1, $2)",
        [student_id, status]
      );
      res.json({ message: `Added ${status} for student ID ${student_id}` });
    } else {
      const latest_id = latest.rows[0].id;

      // Update the latest record’s status
      await pool.query("UPDATE attendance SET status = $1 WHERE id = $2", [
        status,
        latest_id,
      ]);
      res.json({ message: `Updated attendance for student ID ${student_id}` });
    }
  } catch (err) {
    console.error("Error updating attendance:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

//  Delete Attendance for a student
// export const deleteAttendance = async (req: Request, res: Response) => {
//   try {
//     const { student_id } = req.params;

//     await pool.query("DELETE FROM attendance WHERE student_id=$1", [student_id]);

//     res.json({ message: "Attendance deleted successfully" });
//   } catch (err) {
//     console.error("Error deleting attendance:", err);
//     res.status(500).json({ message: "Server Error" });
//   }
// };
