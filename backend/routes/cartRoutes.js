import express from "express";
import { getCart, saveCart } from "../controller/cartController.js";
import cartSessionMiddleware from "../middleware/cartSessionMiddleware.js";

const router = express.Router();

router.use(cartSessionMiddleware);
router.route("/").get(getCart).put(saveCart);

export default router;
