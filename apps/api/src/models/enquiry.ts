import { model, Schema } from "mongoose";
import { serviceOptions } from "@sage/shared";

const enquirySchema = new Schema({
  requestKey: { type: String, required: true, unique: true },
  requestFingerprint: { type: String, required: true, select: false },
  fullName: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  phone: { type: String, maxlength: 32 },
  organization: { type: String, required: true, maxlength: 150 },
  designation: { type: String, maxlength: 100 },
  service: { type: String, enum: serviceOptions, required: true },
  message: { type: String, required: true, maxlength: 2500 },
  consent: { type: Boolean, required: true, validate: (value: boolean) => value === true },
  consentVersion: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  status: { type: String, required: true, enum: ["new", "in_review", "closed"], default: "new" },
  notificationStatus: {
    type: String, required: true, enum: ["pending", "accepted", "failed", "unconfigured"], default: "pending",
  },
}, { timestamps: true, strict: "throw", versionKey: false });

enquirySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const EnquiryRecord = model("Enquiry", enquirySchema);
