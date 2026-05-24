import mongoose from "mongoose";

const deploymentSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: true,
    },

    domain: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "failed"],
      default: "pending",
    },
    createdAt: {
      type: Date,
      default: Date.now,
    }
  },
  {
    timestamps: true,
  }
);

const Deployment = mongoose.model("Deployment", deploymentSchema);

export default Deployment;