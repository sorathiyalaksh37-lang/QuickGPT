import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Chat from "../models/Chat.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
}

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  
  try {
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      return res.json({ success: false, message: 'User Already Exists' });
    }
    
    const user = await User.create({ name, email, password, credits: 20 }); 
    const token = generateToken(user._id);
    
    res.json({ 
      success: true, 
      token, 
      user: { 
        credits: user.credits, 
        name: user.name, 
        email: user.email 
      } 
    });
  } catch(error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
}

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const user = await User.findOne({ email });
    
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      
      if (isMatch) {
        const token = generateToken(user._id);
        return res.json({ success: true, token });
      }
    }
    
    return res.json({ success: false, message: "Invalid email or password" });
  } catch(error) {
    return res.json({ success: false, message: error.message });
  }
}

export const getUser = async (req, res) => {
  try {
    return res.json({ success: true, user: req.user });
  } catch(error) {
    return res.json({ success: false, message: error.message });
  }
}

export const addCredits = async (req, res) => {
  try {
    const { amount } = req.body;
    
    if (!amount || amount <= 0) {
      return res.json({ success: false, message: "Invalid credit amount" });
    }
    
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }
    
    user.credits = (user.credits || 0) + amount;
    await user.save();
    
    res.json({ 
      success: true, 
      credits: user.credits,
      message: `Successfully added ${amount} credits`
    });
  } catch (error) {
    console.error("❌ Add credits error:", error);
    res.json({ success: false, message: error.message });
  }
}

export const getPublishedImages = async (req, res) => {
  try {
    const publishedImages = await Chat.aggregate([
      { $unwind: "$messages" },
      {
        $match: {
          "messages.isImage": true,
          "messages.isPublished": true
        }
      },
      {
        $project: {
          _id: 0,
          imageUrl: "$messages.content",
          userName: "$userName",
          createdAt: "$messages.timestamp"
        }
      },
      { $sort: { createdAt: -1 } }
    ]);

    res.json({ 
      success: true, 
      images: publishedImages 
    });
  } catch (error) {
    console.error("❌ Get published images error:", error);
    res.json({ 
      success: false, 
      message: error.message,
      images: [] 
    });
  }
}