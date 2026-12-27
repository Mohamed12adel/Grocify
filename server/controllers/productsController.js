import { pool } from "../config/database.js";

export async function getProducts(req, res) {
  const filters = [];
  const values = [];

  const addFilter = (condition, value) => {
    values.push(value);
    filters.push(condition.replace("?", `$${values.length}`));
  };

  if (req.query.cat_id !== undefined) {
    addFilter("cat_id = ?", req.query.cat_id);
  }
  if (req.query.name !== undefined) {
    addFilter("name ILIKE ?", `%${req.query.name}%`);
  }
  if (req.query.min_price !== undefined) {
    addFilter("price >= ?", req.query.min_price);
  }
  if (req.query.max_price !== undefined) {
    addFilter("price <= ?", req.query.max_price);
  }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM products ${where} ORDER BY id`,
    values,
  );
  res.json(result.rows);
}

export async function createProduct(req, res) {
  const { cat_id, name, price, image } = req.body;
  const result = await pool.query(
    "INSERT INTO products (cat_id, name, price, image) VALUES ($1, $2, $3, $4) RETURNING *",
    [cat_id, name, price, image],
  );
  res.status(201).json(result.rows[0]);
}

export async function updateProduct(req, res) {
  const { cat_id, name, price, image } = req.body;
  const result = await pool.query(
    "UPDATE products SET cat_id = $1, name = $2, price = $3, image = $4 WHERE id = $5 RETURNING *",
    [cat_id, name, price, image, req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(result.rows[0]);
}

export async function deleteProduct(req, res) {
  const result = await pool.query(
    "DELETE FROM products WHERE id = $1 RETURNING *",
    [req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.json(result.rows[0]);
}
