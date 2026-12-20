import {redis} from "../../db/redisConnection.js";
import express from "express";
import {BANNER_KEY} from "../../enum/banner.js";
export const router = express.Router();

router.post("/banner", async (req, res)=>{

  await redis.set(BANNER_KEY, req.body.message || "Welcome to the Application");
  res.json({success: true});
})

router.get("/banner", async(req, res) => {
  const message = await redis.get(BANNER_KEY);

  res.json({message: message});
})

router.delete("/banner", async(req, res) => {
  await redis.del(BANNER_KEY);
  res.json({success: true});
})

router.get("/banner/exists", async(req, res) => {
  const exists = await redis.exists(BANNER_KEY); // return 1 if exists, 0 if not
  res.json({exists: Boolean(exists), content: exists});
})