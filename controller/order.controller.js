import {User} from "../models/user.model.js";
import { Order } from "../models/order.model.js";
import { Book } from "../models/book.model.js";


export const placeOrder = async (req, res, next) => {
  try {
    const { userId, order } = req.body;

    for (const orderData of order) {
      const newOrder = new Order({user: userId, book: orderData._id,});

      const savedOrder = await newOrder.save();

      await User.findByIdAndUpdate(userId, {$push: { orders: savedOrder._id }});

      await User.findByIdAndUpdate(userId, {$pull: { cart: orderData._id },});
    }

    res.status(201).json({message: "Order placed successfully"});
  } catch (err) {
    res.status(500).json({message: "Internal Server Error",});
  }
};



export const getOrderHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await Order.find({ user: userId })
      .populate("book")
      .sort({ createdAt: -1 });

    return res.status(200).json({message: "Order history fetched successfully",data: orders,});

  } catch (error) {
    return res.status(500).json({message: "Internal Server error"});
  }
};


export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "username email")
      .populate("book")
      .sort({ createdAt: -1 });

    return res.status(200).json({message: "All orders fetched successfully",data: orders});

  } catch (error) {
    return res.status(500).json({message: "Internal Server error"});
  }
};



export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({message: "Order not found",});
    }

    return res.status(200).json({message: "Order status updated successfully",data: order,});

  } catch (error) {
    return res.status(500).json({message: "Internal Server error"});
  }
};