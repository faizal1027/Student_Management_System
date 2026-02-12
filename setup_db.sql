-- Create tables for Student Management System

-- Drop tables if they exist (optional, use with caution)
-- DROP TABLE IF EXISTS marks;
-- DROP TABLE IF EXISTS attendance;
-- DROP TABLE IF EXISTS students;
-- DROP TABLE IF EXISTS users;

-- 1. Create Users Table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL
);

-- 2. Create Students Table
CREATE TABLE students (
    id INT PRIMARY KEY, -- Manual ID as expected by studentController
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    gender VARCHAR(20),
    address TEXT,
    dob DATE
);

-- 3. Create Attendance Table
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    status VARCHAR(20) NOT NULL, -- e.g., 'Present', 'Absent'
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Create Marks Table
CREATE TABLE marks (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    tamil INT DEFAULT 0,
    english INT DEFAULT 0,
    maths INT DEFAULT 0,
    science INT DEFAULT 0,
    social INT DEFAULT 0,
    total INT DEFAULT 0,
    grade VARCHAR(5),
    result VARCHAR(20)
);
