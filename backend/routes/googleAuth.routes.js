import { Router } from "express";
import { googleAuth } from "../controllers/auth.controllers.js";

const router = Router();

router.route("/google").post(googleAuth);

export default router;