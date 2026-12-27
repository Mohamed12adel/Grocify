import { pool } from "./config/database.js";
import app from "./app.js";

const port = Number(process.env.PORT || 3000);

try {
  await pool.query("SELECT 1");
  app.listen(port, "0.0.0.0", () => {
    console.log(`Grocify API listening on port ${port}`);
  });
} catch (error) {
  console.error("Unable to connect to PostgreSQL:", error);
  await pool.end();
  process.exitCode = 1;
}
