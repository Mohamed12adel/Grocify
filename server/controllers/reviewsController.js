import { pool } from "../config/database.js";

export async function getReviews(req, res) {
  const filters = [];
  const values = [];

  if (req.query.user_id !== undefined) {
    values.push(req.query.user_id);
    filters.push(`user_id = $${values.length}`);
  }
  if (req.query.rating !== undefined) {
    values.push(req.query.rating);
    filters.push(`rating = $${values.length}`);
  }

  const where = filters.length ? `WHERE ${filters.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM reviews ${where} ORDER BY id`,
    values,
  );
  res.json(result.rows);
}

export async function createReview(req, res) {
  const { user_id, review, rating } = req.body;
  const result = await pool.query(
    "INSERT INTO reviews (user_id, review, rating) VALUES ($1, $2, $3) RETURNING *",
    [user_id, review, rating],
  );
  res.status(201).json(result.rows[0]);
}

export async function updateReview(req, res) {
  const { user_id, review, rating } = req.body;
  const result = await pool.query(
    "UPDATE reviews SET user_id = $1, review = $2, rating = $3 WHERE id = $4 RETURNING *",
    [user_id, review, rating, req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Review not found" });
  }
  res.json(result.rows[0]);
}

export async function deleteReview(req, res) {
  const result = await pool.query(
    "DELETE FROM reviews WHERE id = $1 RETURNING *",
    [req.params.id],
  );
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "Review not found" });
  }
  res.json(result.rows[0]);
}
