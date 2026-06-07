import {User} from "../models/user.model.js";
import {Book} from "../models/book.model.js";

export const addToCart = async (req, res,next) => {
  try {
    const { bookId,userId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({message: "User not found"});
    }

    const isBookInCart = user.cart.some((id) => id.toString() === bookId);

    if (isBookInCart) {
      return res.status(400).json({message: "Book is already in cart"});
    }

    await User.findByIdAndUpdate(userId, {$push: { cart: bookId },});

    return res.status(200).json({message: "Book added to cart"});
  } catch (error) {
    return res.status(500).json({message: "Server error"});
  }
};


export const removeFromCart = async (req, res, next) => {
  try {
    const { bookId } = req.params;
    const { userId } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isBookInCart = user.cart.some(
      (id) => id.toString() === bookId
    );

    if (!isBookInCart) {
      return res.status(400).json({ message: "Book is not in cart" });
    }

    await User.findByIdAndUpdate(userId, {
      $pull: { cart: bookId },
    });

    return res.status(200).json({ message: "Book removed from cart" });

  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
};


export const grtUserCart = async(req, res, next) => {
   try{
     const {userId} = req.params;

     const userData = await User.findById(userId).populate("cart");
     const cart = userData.cart.reverse();

    return res.status(200).json({ message: "User's Cart Fetched Successfully..." , data : cart});
   }catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Server error" });
  }
}