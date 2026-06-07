import express from "express";
import dotenv from "dotenv";
import UserRouter from "./routes/user.route.js";
import BookRouter from "./routes/book.route.js";
import FavBookRouter from "./routes/favourite.route.js";
import CartRouter from "./routes/cart.route.js";
import OrderRouter from "./routes/order.route.js";
import cors from "cors";
import { conn } from "./conn/conn.js";

dotenv.config();

const port = process.env.PORT;
const app = express();

conn();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/user",UserRouter);
app.use("/book",BookRouter);
app.use("/favbook",FavBookRouter);
app.use("/cart",CartRouter);
app.use("/order",OrderRouter);



app.listen(port, () => {
  console.log(`Server Started ${port}`);
})