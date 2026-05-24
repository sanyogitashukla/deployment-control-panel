import express from "express";

import {
  createDeployment,
  getDeploymentStatus,
} from "../controllers/deployController.js";

const router = express.Router();

router.post("/deploy", createDeployment);

router.get("/status/:id", getDeploymentStatus);

export default router;