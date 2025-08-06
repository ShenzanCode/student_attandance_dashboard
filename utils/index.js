import 'dotenv/config'; // Load environment variables from .env file
import { drizzle } from "drizzle-orm/mysql2"; // Import drizzle ORM for mysql2
import mysql from "mysql2/promise"; // Import mysql2 for promise-based connection

// Using pool connection
const poolConnection = mysql.createPool({
  host: "localhost",           // Host of the MySQL server
  user: "root",                // Username for MySQL
  database: "Attendance_manager", // Your database name
  port: 3306,                  // Port number for MySQL
});

export const db = drizzle({ client: poolConnection });
