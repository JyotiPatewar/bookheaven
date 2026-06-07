import express from "express";
import {body} from "express-validator"
import { signUp, signIn, updateAddress,getUserInfo} from "../controller/user.controller.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.post("/signup",
body("username","username is Required").notEmpty(),
body("email","Invalid Email Id").isEmail(),
body("email","Emal Id is Required").notEmpty(),
body("password","Password is Required").notEmpty(),
signUp);

router.post("/signin", signIn);

router.get("/profile", auth, (req, res) => {
  return res.status(200).json({
    message: "Authorized User"
  });
})

router.get("/get-user/:userId", auth, getUserInfo);

router.put("/update-address/:userId",auth,updateAddress);

export default router;