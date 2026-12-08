import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { 
        type: String, 
        required: true
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true 
    },
    googleId: { 
        type: String, 
        unique: true, 
        sparse: true 
    },
    avatar: { 
        type: String 
    },
    password: { 
        type: String 
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);