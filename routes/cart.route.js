import express from "express";
import { addToCart, removeFromCart,grtUserCart } from "../controller/cart.controller.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/add-to-cart", auth, addToCart);
router.put("/remove-from-cart/:bookId", auth, removeFromCart);
router.get("/get-user-cart/:userId", auth, grtUserCart);



export default router;