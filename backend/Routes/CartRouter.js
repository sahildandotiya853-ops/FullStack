import {Router} from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
  updateCartItem 
} from "../controllers/CartController.js";
import { Auth } from "../middlewares/Authmiddleware.js";

const router = Router()

router.get("/", Auth, getCart);
router.post("/", Auth, addToCart);
router.delete("/:productId", Auth, removeFromCart);
router.delete("/", Auth, clearCart);
router.put("/", Auth, updateCartItem);
router

export {router};
