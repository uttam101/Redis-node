import {redis } from "../../db/redisConnection.js";
import express from "express";

export const router = express.Router();

router.post("/user/:id", async (req, res) => {
  const { id } = req.params;

  await redis.set(`user:${id}:json`, JSON.stringify(req.body));

  res.json({ message: "User data stored as JSON successfully" });
})

router.get("/user/:id", async (req, res) => {
  const { id } = req.params;

  const userData = await redis.get(`user:${id}:json`);

  if (!userData) {
    res.json({ message: "User data not found" });
    return;
  }

  res.json({ message: "User data retrieved successfully", data: JSON.parse(userData) });
})

router.post("/user-hash/:id", async (req, res) => {
  const { id } = req.params;

  await redis.hset(`user:${id}:hash`, req.body);

  res.json({ message: "User data stored successfully in hash" });
})

router.get("/user-hash/:id", async (req, res) => {
  const { id } = req.params;

  const userData = await redis.hgetall(`user:${id}:hash`);

  if (Object.keys(userData).length === 0) {
    res.json({ message: "User data not found" });
    return;
  }

  res.json({ message: "User data retrieved successfully", data: userData });
})
//update user data in hash
router.put("/user-hash/:id", async (req, res) => {
  const { id } = req.params;

  await redis.hset(`user:${id}:hash`, 'email',req.body.email);

  res.json({ message: "User data updated successfully in hash" });

})