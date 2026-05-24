import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({
  maxRetriesPerRequest: null,
});

const deployQueue = new Queue("deployments", {
  connection,
});

export { deployQueue, connection };