import crypto from "crypto";
import Razorpay from "razorpay";
import { Registration } from "../models/registration.model.js";

export const createOrder = async (req, res) => {
  try {
    const { totalAmount } = req.body;

    if (!totalAmount || totalAmount <= 0) {
      return res.status(400).json({ message: "Invalid payment amount" });
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: Math.round(totalAmount * 100), // Convert INR to paise
      currency: "INR",
      receipt: `fest27_${Date.now()}`,
    });

    return res.status(200).json({ order });
  } catch (error) {
    console.error("Razorpay Order Error:", error);
    return res.status(500).json({ message: "Failed to create Razorpay order" });
  }
};

export const verifyAndRegister = async (req, res) => {
  try {
    const {
      userId,
      events,
      totalAmount,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!userId || !events?.length || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ message: "Missing payment verification fields" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Payment signature verification failed" });
    }

    const incomingEventIds = events.map((e) => e.eventId);
    const alreadyRegistered = await Registration.findOne({
      user: userId,
      paymentStatus: "PAID",
      "events.eventId": { $in: incomingEventIds },
    });

    if (alreadyRegistered) {
      return res.status(409).json({ message: "You already hold a pass for one or more selected events." });
    }

    const registration = await Registration.create({
      user: userId,
      events,
      totalAmount,
      razorpayOrderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      paymentStatus: "PAID",
    });

    return res.status(201).json({
      message: "Payment verified and events registered",
      registration,
    });
  } catch (error) {
    console.error("Payment Verification Error:", error);
    return res.status(500).json({ message: "Failed to verify payment" });
  }
};

export const getUserRegistrations = async (req, res) => {
  try {
    const { userId } = req.params;
    const registrations = await Registration.find({ user: userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({ registrations });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch registrations" });
  }
};

export const getLiveSeatCounts = async (req, res) => {
  try {
    const aggregation = await Registration.aggregate([
      { $match: { paymentStatus: "PAID" } },
      { $unwind: "$events" },
      {
        $group: {
          _id: "$events.eventId",
          count: { $sum: 1 },
        },
      },
    ]);

    const counts = {};
    for (const item of aggregation) {
      counts[item._id] = item.count;
    }

    return res.status(200).json({ counts });
  } catch (error) {
    console.error("Seat Count Aggregation Error:", error);
    return res.status(500).json({ message: "Failed to fetch live seat counts" });
  }
};

export const claimFreePass = async (req, res) => {
  try {
    const { userId, event } = req.body;

    if (!userId || !event?.eventId) {
      return res.status(400).json({ message: "userId and event details are required" });
    }

    const existing = await Registration.findOne({
      user: userId,
      paymentStatus: "PAID",
      "events.eventId": event.eventId,
    });

    if (existing) {
      return res.status(400).json({ message: "You have already claimed this free night pass" });
    }

    const stamp = Date.now();
    const registration = await Registration.create({
      user: userId,
      events: [
        {
          eventId: event.eventId,
          title: event.title,
          category: event.category || "Exclusive Night",
          fee: 0,
        },
      ],
      totalAmount: 0,
      orderId: `FREE_ORD_${stamp}`,
      paymentId: `FREE_PASS_${stamp}`,
      paymentStatus: "PAID",
    });

    return res.status(201).json({
      message: "Free night pass claimed successfully",
      registration,
    });
  } catch (error) {
    console.error("Claim Free Pass Error:", error);
    return res.status(500).json({ message: "Failed to claim free pass" });
  }
};