import {redis} from "../../db/redisConnection.js";
import express from "express";
import {QUEUE_NAME} from "../../enum/queue.js";

export const router = express.Router();


router.post("/email", async (req, res) => {
  const job = {
    to: req.body.to,
    subject: req.body.subject,
    body: req.body.body,
    createdAt: new Date().toISOString()
  }

  await redis.lpush(QUEUE_NAME, JSON.stringify(job));

  res.json({ message: "Email added to queue" });
})

router.get("/email/process-one", async (req, res) => {
  const jobData = await redis.rpop(QUEUE_NAME);

  if (!jobData) {
    res.json({ message: "No email jobs in the queue" });
    return;
  }

  const job = JSON.parse(jobData);

  res.json({ message: "Email processed", job });
})