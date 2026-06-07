import express from "express";
import { addBookToFav, removeBookFromFav, getFavBooks } from "../controller/favourite.controller.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.put("/add-book-to-fav/:userId",auth, addBookToFav);
router.put("/remove-book-from-fav/:userId", auth, removeBookFromFav);
router.get("/user-fav-books/:userId", auth, getFavBooks);

export default router;