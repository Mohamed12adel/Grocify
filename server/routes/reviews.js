import { Router } from "express";
import {
  createReview,
  deleteReview,
  getReviews,
  updateReview,
} from "../controllers/reviewsController.js";

const router = Router();

router.route("/").get(getReviews).post(createReview);

router.route("/:id").put(updateReview).delete(deleteReview);

export default router;
