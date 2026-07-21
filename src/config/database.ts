import * as sql from "mssql";
import dotenv from "dotenv";

dotenv.config();

const config: sql.config = {
  server: process.env.DB_SERVER!,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_DATABASE!,
  user: process.env.DB_USER!,
  password: process.env.DB_PASSWORD!,
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

const pool = new sql.ConnectionPool(config);
const poolConnect = pool.connect().catch(err => {
  console.error("SQL Connection Error:");
  console.error(err);
  throw err;
});

export async function getConnection(): Promise<sql.ConnectionPool> {
  await poolConnect;
  return pool;
}