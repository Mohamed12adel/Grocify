import { pool } from "../config/database.js";

export async function getUsers(req, res) {
  const result = await pool.query("SELECT * FROM users ORDER BY id");
  res.json(result.rows);
}

export async function getUser(req, res) {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [
    req.params.id,
  ]);
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(result.rows[0]);
}

export async function createUser(req, res) {
  const { name, title, image } = req.body;
  const result = await pool.query(
    "INSERT INTO users (name, title, image) VALUES ($1, $2, $3) RETURNING *",
    [name, title, image],
  );
  res.status(201).json(result.rows[0]);
}

export async function updateUser(req, res) {
  const { name, title } = req.body;
  const result = await pool.query(
    "UPDATE users SET name = $1, title = $2 WHERE id = $3 RETURNING *",
    [name, title, req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(result.rows[0]);
}

export async function deleteUser(req, res) {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING *",
    [req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }
  res.json(result.rows[0]);
}
