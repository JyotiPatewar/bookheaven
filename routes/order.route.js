import express from "express";
import { placeOrder, getOrderHistory, getAllOrders, updateOrderStatus } from "../controller/order.controller.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/place-order",auth, placeOrder);
router.get("/order-history/:userId", getOrderHistory);
router.get("/get-all-orders", getAllOrders);
router.put("/update-order-status/:orderId", updateOrderStatus);

export default router;