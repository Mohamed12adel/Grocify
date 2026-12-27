import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controllers/productsController.js";

const router = Router();

router.route("/").get(getProducts).post(createProduct);

router.route("/:id").put(updateProduct).delete(deleteProduct);

export default router;
