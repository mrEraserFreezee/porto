import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "aws.connect.psdb.cloud",
  user: "USERNAME",
  password: "PASSWORD",
  database: "bs_fashion",
  ssl: { rejectUnauthorized: true }
});
