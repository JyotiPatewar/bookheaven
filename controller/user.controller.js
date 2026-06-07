import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {User} from "../models/user.model.js";

export const signUp = async (request, response, next) => {
  try {

    const { username, email, password } = request.body;

    // Username validation
    if (username.length <= 2) {
      return response.status(400).json({message: "Username length should be greater than and equal 2"});
    }

    // Username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return response.status(400).json({message: "Username already exists"});
    }

    // Email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return response.status(400).json({message: "Email already exists"});
    }

    // Password validation
    if (password.length < 5) {
      return response.status(400).json({message: "Password length should be greater than 5"});
    }

    // Encrypt Password
    let saltKey = bcrypt.genSaltSync(10);
    let encryptedPassword = bcrypt.hashSync(password, saltKey);

    request.body.password = encryptedPassword;

    // Create User
    let user = await User.create(request.body);
    return response.status(201).json({message: "Sign up success",user});
   } catch (err) {
    console.log(err);
    return response.status(500).json({error: "Internal Server Error"});
  }
};


export const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({error: "Email and password are required"});
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({error: "Invalid email address"});
    }

    const isMatch = bcrypt.compareSync(password, user.password);

    if (!isMatch) {
      return res.status(401).json({error: "Invalid password"});
    }

    const token = generateToken(user._id);

    return res.status(200).json({message: "Login successful",token,user});

  } catch (err) {
    return res.status(500).json({error: "Internal server error"});
  }
};


export const getUserInfo = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select("-password")
      .populate("favourities")
      .populate("cart")
      .populate("orders");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User fetched successfully",
      user,
    });

  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const updateAddress = async(req,res) => {
    try{
      const {userId} = req.params;
      const {address} = req.body;

      const user = await User.findByIdAndUpdate(
        userId, 
        {address},
        {new : true}
      );
console.log(user);
      if(!user){
        return res.status(404).json({message : "User Not Found"});
      }
      return res.status(200).json({message : "Address updated successfully", user});

    }catch(err){
        return res.status(500).json({message : "Internal Server Error"});
    }
}        

export const generateToken = (userId) => {
  let token = jwt.sign({ payload: userId },"book");
  return token;
};