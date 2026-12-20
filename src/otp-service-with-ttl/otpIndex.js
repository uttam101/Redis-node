import {redis} from "../../db/redisConnection.js";
import express from "express";

export const router = express.Router();

function otpKey(phoneNumber){
  return `otp:${phoneNumber}`;
}


router.post("/generate", async (req, res) =>{
  const { phoneNumber } = req.body;

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
  const key = otpKey(phoneNumber);

  await redis.set(key, otp, "EX", 30); // Set OTP with a TTL of 30 seconds

  res.json({ message: "OTP generated successfully", otp });

})


router.post("/verify", async (req, res) => {
  const { phoneNumber, otp } = req.body;

  const key = otpKey(phoneNumber);

  const storedOtp = await redis.get(key);
  if (!storedOtp) {
    res.json({ message: "OTP has expired or does not exist" });
    return;
  }
  if (storedOtp === otp) {
    await redis.del(key); // Delete OTP after successful verification
    res.json({ message: "OTP verified successfully" });
  } else {
    res.json({ message: "Invalid OTP or OTP has expired" });
  }
})

router.get("/:phone/ttl", async (req, res) => {
  const { phone } = req.params;
  const key = otpKey(phone);
  const ttl = await redis.ttl(key);

  res.json({ ttl });
})