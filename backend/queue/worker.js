import { Worker } from "bullmq";
import mongoose from "mongoose";

import Deployment from "../models/Deployment.js";
import { connection } from "./deployQueue.js";

mongoose.connect("mongodb://127.0.0.1:27017/deployment-panel");
console.log("Worker is running...");

const worker = new Worker(
  "deployments",

  async (job) => {
    const { deploymentId } = job.data;

    try {
      console.log("Deployment started...");

      await Deployment.findByIdAndUpdate(deploymentId, {
        status: "in_progress",
      });

      // Simulate Docker deployment
      console.log("Running Docker container...");

      await new Promise((resolve) => setTimeout(resolve, 20000));

      console.log("Docker deployment completed");

      // Simulate AWS Lambda trigger
      console.log("Triggering AWS Lambda...");

      await new Promise((resolve) => setTimeout(resolve, 10000));

      console.log("AWS Lambda executed");

      // Update status
      await Deployment.findByIdAndUpdate(deploymentId, {
        status: "completed",
      });

      console.log("Deployment completed successfully");
    } catch (error) {
      console.log("Worker Error:", error);

      await Deployment.findByIdAndUpdate(deploymentId, {
        status: "failed",
      });
    }
  },

  {
    connection,
  }
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.log(`Job ${job.id} failed`, err);
});