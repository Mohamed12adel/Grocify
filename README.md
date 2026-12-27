# Grocify

Grocify is a grocery storefront built with React and Vite, with an Express API
and PostgreSQL database. The frontend lets visitors browse products by category
or view the full product catalog.

## Features

- Browse the home page and product listings.
- Explore the fruits and vegetables, dairy and eggs, and meat and seafood pages.
- View the full product catalog.
- Load product and category data from the API.
- Manage products, categories, users, and reviews through API endpoints.

## Tech stack

- **Frontend:** React, React Router, Vite, Axios
- **Backend:** Node.js, Express
- **Database:** PostgreSQL

## Project structure

```text
Client/    React frontend
server/    Express API and PostgreSQL configuration
```

## Getting started

You will need Node.js with npm and Docker with Docker Compose.

### 1. Start PostgreSQL

In a terminal, from the `server` directory:

```sh
docker compose up -d
```

The database is published on port `5433`. The schema is defined in
`server/db_data/tables.sql`.

### 2. Start the API

In a separate terminal, from the `server` directory:

```sh
npm install
npm run dev
```

The API listens on `http://localhost:3000` by default. Database connection
settings can be overridden with `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`,
and `DB_NAME`; the API port can be changed with `PORT`.

### 3. Start the frontend

In another terminal, from the `Client` directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The frontend currently requests product and
category data from `http://localhost:3000`.

## API

The API supports the following resources:

- `/products` — list, create, update, and delete products. List requests support
  `cat_id`, `name`, `min_price`, and `max_price` filters.
- `/categories` — list, get by ID, create, update, and delete categories.
- `/users` — list, get by ID, create, update, and delete users.
- `/reviews` — list, create, update, and delete reviews.

See [`server/README.md`](server/README.md) for endpoint details and request
behavior.

## Frontend checks

Run these from the `Client` directory:

```sh
npm run lint
npm run build
```
