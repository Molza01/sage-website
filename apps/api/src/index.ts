import cors from "cors";
import express from "express";
import helmet from "helmet";
import mongoose from "mongoose";
import { loadConfig } from "./config/env.js";
import { handleError } from "./middleware/errors.js";
import { EnquiryRecord } from "./models/enquiry.js";
import { apiRoutes } from "./routes/api.js";

async function start() {
  const config = loadConfig();
  const app = express();
  app.disable("x-powered-by");
  if (typeof config.TRUSTED_PROXY_RANGES === "number" || config.TRUSTED_PROXY_RANGES.length) {
    app.set("trust proxy", config.TRUSTED_PROXY_RANGES);
  }
  app.use(helmet(), (req, res, next) => {
    res.set("Cache-Control", "no-store");
    const origin = req.get("Origin");
    if (origin && !config.CORS_ORIGINS.includes(origin)) {
      res.status(403).json({ error: "Request origin is not allowed." });
      return;
    }
    next();
  }, cors({
    origin: config.CORS_ORIGINS,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Idempotency-Key"],
    maxAge: 600,
  }));
  app.use("/api", apiRoutes(config));
  app.use((_req, res) => { res.status(404).json({ error: "Endpoint not found." }); });
  app.use(handleError);

  mongoose.set("bufferCommands", false);
  await mongoose.connect(config.MONGODB_URI, { serverSelectionTimeoutMS: 4500, maxPoolSize: 20, autoIndex: false });
  await EnquiryRecord.createIndexes();

  const server = app.listen(config.API_PORT, config.API_HOST, () => {
    console.log(`Sage enquiries API listening on port ${config.API_PORT}.`);
  });
  server.on("error", async () => {
    console.error("API listener failed.");
    await mongoose.disconnect();
    process.exitCode = 1;
  });
  const shutdown = () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 12_000).unref();
  };
  process.once("SIGTERM", shutdown);
  process.once("SIGINT", shutdown);
}

start().catch(async (error: unknown) => {
  const message = error instanceof Error && error.message.startsWith("Invalid API configuration")
    ? error.message : "The API could not initialize its database connection or indexes.";
  console.error(message);
  await mongoose.disconnect();
  process.exitCode = 1;
});
