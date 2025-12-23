import express from "express";
import { Auth } from "../middlewares/Authmiddleware.js";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  clearWishlist
} from "../controllers/WishListController.js";

const router = express.Router();

router.get("/", Auth, getWishlist);
router.post("/", Auth, addToWishlist);
router.delete("/:productId", Auth, removeFromWishlist);
router.delete("/", Auth, clearWishlist);

export {router};
