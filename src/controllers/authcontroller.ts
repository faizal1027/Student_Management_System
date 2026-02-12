import { Request, Response } from "express";
import { pool } from "../db/database";
import bcrypt from "bcryptjs";

// Register User
export const signup = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;

    // check if user exists
    const existing = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    if (existing.rowCount! > 0) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email",
      [username, email, hashedPassword]
    );

    res.json({ message: "Signup successful", user: result.rows[0] });
  } catch (err) {
    console.error("Error signing up:", err);
    res.status(500).json({ message: "Error during signup" });
  }
};

// Login User
export const login = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const userResult = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    if (userResult.rowCount === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = userResult.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    res.json({ message: "Login successful" });
  } catch (err) {
    console.error("Error logging in:", err);
    res.status(500).json({ message: "Error during login" });
  }
};
