
import { Schema, model, models } from "mongoose";

const applicationSchema = new Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },

    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified",
      maxlength: 100,
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Interview",
        "Offer",
        "Rejected",
      ],
      default: "Applied",
      required: true,
    },

    appliedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },

    jobUrl: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },

    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: 3000,
    },
  },
  {
    timestamps: true,
  }
);

const Application =models.Application || model("Application", applicationSchema);

export default Application;
