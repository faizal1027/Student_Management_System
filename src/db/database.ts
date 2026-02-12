


import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

console.log("DB_USER:", process.env.DB_USER);       // should log: postgres
console.log("DB_PASSWORD:", process.env.DB_PASSWORD); // should log: postgres

export const pool = new Pool({
  user: process.env.DB_USER as string,
  host: process.env.DB_HOST as string,
  database: process.env.DB_NAME as string,
  password: process.env.DB_PASSWORD as string,
  port: Number(process.env.DB_PORT),
});
