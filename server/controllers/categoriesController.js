import { pool } from "../config/database.js";

export async function getCategories(req, res) {
  const result = await pool.query("SELECT * FROM categories ORDER BY id");
  res.json(result.rows);
}

export async function getCategory(req, res) {
  const result = await pool.query(
    "SELECT * FROM categories WHERE id = $1",
    [req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Category not found" });
  }
  res.json(result.rows[0]);
}

export async function createCategory(req, res) {
  const { name, description, image, banner } = req.body;
  const result = await pool.query(
    "INSERT INTO categories (name, description, image, banner) VALUES ($1, $2, $3, $4) RETURNING *",
    [name, description, image, banner],
  );
  res.status(201).json(result.rows[0]);
}

export async function updateCategory(req, res) {
  const { name, description, image, banner } = req.body;
  const result = await pool.query(
    "UPDATE categories SET name = $1, description = $2, image = $3, banner = $4 WHERE id = $5 RETURNING *",
    [name, description, image, banner, req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Category not found" });
  }
  res.json(result.rows[0]);
}

export async function deleteCategory(req, res) {
  const result = await pool.query(
    "DELETE FROM categories WHERE id = $1 RETURNING *",
    [req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Category not found" });
  }
  res.json(result.rows[0]);
}
