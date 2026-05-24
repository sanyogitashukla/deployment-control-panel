import express from "express";
import cors from "cors";

import deployRoutes from "./routes/deployRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api", deployRoutes);

export default app;