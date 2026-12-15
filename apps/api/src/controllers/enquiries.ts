import { createHash, randomUUID } from "node:crypto";
import type { RequestHandler } from "express";
import mongoose from "mongoose";
import { enquirySchema } from "@sage/shared";
import type { ApiConfig } from "../config/env.js";
import { EnquiryRecord } from "../models/enquiry.js";
import { createNotifier, type Notifier } from "../services/notification.js";
import { idempotencyKeySchema, looksLikeSpam } from "../validators/enquiry.js";

export function receiveEnquiry(config: ApiConfig, customNotify?: Notifier | null): RequestHandler {
  const notify = customNotify === undefined ? createNotifier(config) : customNotify;

  return async (req, res) => {
    const parsed = enquirySchema.safeParse(req.body);
    const key = idempotencyKeySchema.safeParse(req.get("Idempotency-Key") ?? randomUUID());
    if (!parsed.success || !key.success) {
      const fieldErrors: Record<string, string> = {};
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const field = issue.path[0];
          if (typeof field === "string") fieldErrors[field] ??= issue.message;
        }
      }
      res.status(422).json({ error: "Check the information you entered and try again.", fieldErrors });
      return;
    }

    const { companyWebsite, ...enquiry } = parsed.data;
    if (companyWebsite?.trim() || looksLikeSpam(enquiry.message)) {
      res.status(422).json({ error: "We could not accept this enquiry. Review your message and try again." });
      return;
    }

    const requestKey = key.data;
    const requestFingerprint = createHash("sha256").update(JSON.stringify(enquiry)).digest("hex");
    const expiresAt = new Date(Date.now() + config.ENQUIRY_RETENTION_DAYS * 86_400_000);
    let record;
    try {
      record = await EnquiryRecord.create({
        ...enquiry, requestKey, requestFingerprint, expiresAt,
        consentVersion: config.PRIVACY_NOTICE_VERSION,
        notificationStatus: notify ? "pending" : "unconfigured",
      });
    } catch (error) {
      if (!(error instanceof mongoose.mongo.MongoServerError) || error.code !== 11000) throw error;
      const existing = await EnquiryRecord.findOne({ requestKey }).select("+requestFingerprint").lean();
      if (!existing || existing.requestFingerprint !== requestFingerprint) {
        res.status(409).json({ error: "This submission reference has already been used." });
        return;
      }
      res.status(200).json({ status: "received" });
      return;
    }

    if (notify) {
      let status: "accepted" | "failed" = "accepted";
      try {
        await notify({
          ...enquiry,
          id: record.id,
          requestKey,
          submittedAt: record.createdAt instanceof Date ? record.createdAt : new Date(),
        });
      } catch (error) {
        status = "failed";
        const reason = error instanceof Error && (error.message.startsWith("Resend API error") || error.message.startsWith("SMTP relay"))
          ? error.message
          : error instanceof Error ? error.name : "UnknownError";
        console.error(`Enquiry notification attempt failed: ${reason}`);
      }
      try {
        await EnquiryRecord.updateOne({ _id: record._id, notificationStatus: "pending" }, { notificationStatus: status });
      } catch {
        console.error("Enquiry notification status could not be updated.");
      }
    }

    // Confirm receipt after durable database persistence; notification failures are tracked on the record.
    res.status(201).json({ status: "received" });
  };
}
