import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "", 
  database: "coworking_db",
  waitForConnections: true,
  connectionLimit: 10,
});

export default pool;