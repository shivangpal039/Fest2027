import express from "express";
import cors from "cors";

import auth from "./routes/googleAuth.routes.js";
import registrationRoutes from "./routes/registration.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).json({ status: "Fest 2027 API live" });
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/v1/auth", auth);
app.use("/api/v1/events", registrationRoutes);

export default app;