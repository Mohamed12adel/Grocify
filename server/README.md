# Grocify API

Start the PostgreSQL container from this directory with `docker compose up -d`.
The API connects to the published host port `5433` by default and listens on
port `3000`.

Database connection settings can be overridden with `DB_HOST`, `DB_PORT`,
`DB_USER`, `DB_PASSWORD`, and `DB_NAME`. The API listen port can be changed
with `PORT`.

Run the API from this directory with `npm run dev`.

All SQL values are passed as PostgreSQL query parameters. Do not construct SQL
from request values.

## Endpoints

- `GET /products` — list products; optional filters: `cat_id`, `name`
  (case-insensitive substring), `min_price`, and `max_price`.
- `POST /products` — create a product.
- `PUT`, `DELETE /products/:id` — update or delete a product.
- `GET /categories` — list categories; `GET /categories/:id` gets one category.
- `POST /categories` — create a category.
- `PUT`, `DELETE /categories/:id` — update or delete a category.
- `GET /reviews` — list reviews; optional filters: `user_id` and `rating`.
- `POST /reviews` — create a review.
- `PUT`, `DELETE /reviews/:id` — update or delete a review.
- `GET /users` — list users; `GET /users/:id` gets one user.
- `POST /users` — create a user.
- `PUT`, `DELETE /users/:id` — update or delete a user.

Create and update requests use JSON bodies with the column names from
`db_data/tables.sql`. Updates use the record `id` from the URL and replace the
resource fields. Creates return the inserted row, updates return the updated
row, and deletes return the deleted row.
