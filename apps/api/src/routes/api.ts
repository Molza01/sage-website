import express from "express";
import { rateLimit } from "express-rate-limit";
import mongoose from "mongoose";
import type { ApiConfig } from "../config/env.js";
import { receiveEnquiry } from "../controllers/enquiries.js";
import type { Notifier } from "../services/notification.js";

export function apiRoutes(config: ApiConfig, customNotify?: Notifier | null) {
  const router = express.Router();
  const limitEnquiries = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { error: "Too many submissions. Wait a few minutes and try again." },
  });

  router.get("/health", (_req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ status: ready ? "ok" : "unavailable" });
  });

  router.post("/enquiries", limitEnquiries, (req, res, next) => {
    if (!req.is("application/json")) {
      res.status(415).json({ error: "Send the enquiry as JSON." });
      return;
    }
    next();
  }, express.json({ limit: "20kb", inflate: false }), receiveEnquiry(config, customNotify));

  return router;
}
