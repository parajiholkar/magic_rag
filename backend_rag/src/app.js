import express from "express";
import cors from "cors";
import router from "./router/index.js";

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.raw({ type: "application/pdf", limit: "50mb" }));

app.get("/", (req, res) => {
  res.status(200).json({ status: 200, message: "Welcome to my API!" });
});

app.get("/health", (_req, res) => res.json({ status: "ok" }));

app.use("/api", router);

export default app;
