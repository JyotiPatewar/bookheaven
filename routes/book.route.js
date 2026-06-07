import express from "express";
import { addBook, updateBook, deleteBook, getBooklist, getRecentBook, getBookById } from "../controller/book.controller.js";

const router = express.Router();

//add book --admin
router.post("/add-book", addBook);

//update book details
router.put("/update-book/:bookId", updateBook);

//delete book 
router.delete("/delete-book/:bookId", deleteBook);

//getAll books 
router.get("/getAll-book", getBooklist);

//getRecent book details
router.get("/get-recent-book", getRecentBook);

//getBookByID 
router.get("/get-bookById/:bookId", getBookById);

export default router;