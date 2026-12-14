import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

export const handleError: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }
  if (error?.type === "entity.too.large") {
    res.status(413).json({ error: "This enquiry exceeds the request size limit." });
    return;
  }
  if (error?.type === "entity.parse.failed") {
    res.status(400).json({ error: "The request could not be read." });
    return;
  }
  if (error?.status === 415) {
    res.status(415).json({ error: "Send the enquiry as uncompressed JSON." });
    return;
  }
  if (error instanceof mongoose.Error || error instanceof mongoose.mongo.MongoError) {
    console.error("Enquiry database operation failed.");
    res.status(503).json({ error: "The enquiry service is temporarily unavailable. Please try again." });
    return;
  }
  console.error("Unhandled API request error.");
  res.status(500).json({ error: "The enquiry could not be saved. Please try again." });
};
