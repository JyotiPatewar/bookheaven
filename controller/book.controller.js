import {User} from "../models/user.model.js";
import {Book} from "../models/book.model.js";

export const addBook = async (req, res) => {
  try {
    const {id} = req.headers;
    const user = await User.findById(id);
    if(user.role != "admin"){
        return res.status(400).jason({message : "You dont have access to perform amin word"});
    }
    const book = await Book.create(req.body);
    return res.status(201).json({message: "Book Added Successfully",book});
  } catch (err) {
    return res.status(500).json({message: "Internal Server Error"});
  }
};


export const updateBook = async (req, res) => {
  try {
    const { bookId } = req.params;

    const book = await Book.findByIdAndUpdate(
      bookId,
      req.body,
      { new: true }
    );

    if (!book) {
      return res.status(404).json({message: "Book Not Found"});
    }

    return res.status(200).json({message: "Book Updated Successfully",book});

  } catch (err) {
    console.log(err);
    return res.status(500).json({message: "Internal Server Error"});
  }
};


export const deleteBook = async (req, res,next) => {
  try {
    const { bookId } = req.params;

    const book = await Book.findByIdAndDelete(bookId);

    if (!book) {
      return res.status(404).json({message: "Book Not Found"});
    }

    return res.status(200).json({message: "Book Deleted Successfully",book});

  } catch (err) {
    console.log(err);
    return res.status(500).json({message: "Internal Server Error"});
  }
}


export const getBooklist = async (req, res) => {
  try {
const books = await Book.find()
      .sort({ createdAt: -1 });
    return res.status(200).json({ book: books });
  } catch (err) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getRecentBook = async (req, res, next) => {
  try {
const books = await Book.find()
      .sort({ createdAt: -1 })
      .limit(4);
    return res.status(200).json({ book: books });
  } catch (err) {
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getBookById = async (req, res, next) => {
  try {
    const { bookId } = req.params;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ book });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ error: err.message });
  }
};