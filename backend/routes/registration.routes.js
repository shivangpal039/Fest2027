import { Router } from "express";
import {
  createOrder,
  verifyAndRegister,
  getUserRegistrations,
  getLiveSeatCounts,
  claimFreePass
} from "../controllers/registration.controllers.js";

const router = Router();

router.get("/seat-counts", getLiveSeatCounts);
router.post("/create-order", createOrder);
router.post("/verify", verifyAndRegister);
router.get("/user/:userId", getUserRegistrations);
router.post("/claim-free", claimFreePass);

export default router;