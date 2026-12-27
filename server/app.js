import express from "express";
import categoriesRouter from "./routes/categories.js";
import productsRouter from "./routes/products.js";
import reviewsRouter from "./routes/reviews.js";
import usersRouter from "./routes/users.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use("/products", productsRouter);
app.use("/categories", categoriesRouter);
app.use("/reviews", reviewsRouter);
app.use("/users", usersRouter);

export default app;
