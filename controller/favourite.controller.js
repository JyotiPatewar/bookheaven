import {User} from "../models/user.model.js";
import {Book} from "../models/book.model.js";

export const addBookToFav = async (req, res) => {
  try {
    const { userId } = req.params;
    const { bookId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!user.favourities) {
      user.favourities = [];
    }

    // FIX: ObjectId safe comparison
    const alreadyExists = user.favourities.some(
      (id) => id.toString() === bookId
    );

    if (alreadyExists) {
      return res.status(400).json({ message: "Book already in favorites" });
    }

    user.favourities.push(bookId);

    await user.save();

    return res.status(200).json({
      message: "Book added to favorites",
      favouriteBooks: user.favourities
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const removeBookFromFav = async (req, res) => {
  try {
    const { userId } = req.params;
    const { bookId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $pull: { favourities: bookId } },
      { new: true }
    );

    return res.status(200).json({
      message: "Book removed from favourites",
      favouriteBooks: updatedUser.favourities
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};


export const getFavBooks = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).populate("favourities");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: "Favourite books fetched successfully",
      favouriteBooks: user.favourities || []
    });

  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};