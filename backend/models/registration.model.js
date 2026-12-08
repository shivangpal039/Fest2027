import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    events: [
      {
        eventId: { 
            type: String, 
            required: true 
        },
        title: { 
            type: String, 
            required: true 
        },
        category: { 
            type: String, 
            required: true 
        },
        fee: { 
            type: Number, 
            required: true 
        },
      },
    ],
    totalAmount: { 
        type: Number, 
        required: true 
    },
    razorpayOrderId: { 
        type: String, 
        required: true 
    },
    paymentId: { 
        type: String, 
        required: true 
    },
    paymentStatus: {
      type: String,
      enum: ["PAID", "PENDING", "FAILED"],
      default: "PAID",
    },
  },
  { timestamps: true }
);

export const Registration = mongoose.model("Registration", registrationSchema);