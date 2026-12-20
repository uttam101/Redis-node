import {redis} from "./db/redisConnection.js";
import {mongo} from "./db/mongoConnection.js";
import {router} from "./src/site-banner/index.js";
import {router as otpRouter} from "./src/otp-service-with-ttl/otpIndex.js";
import {router as profileRouter} from "./src/profile-json-vs-hash/index.js";
import {router as queueRouter} from "./src/email-queue-with-lists/queueIndex.js";
import express from "express";

const app = express();
app.use(express.json());

app.use("/site-banner", router);
app.use("/otp", otpRouter);
app.use("/profile", profileRouter);
app.use("/queue", queueRouter);


app.get("/mongo", async (req, res) => {
  if (mongo.readyState === 1) {
    res.json({ message: "MongoDB is connected", dbname: mongo.name, host: mongo.host, port: mongo.port });
  } else {
    res.json({ message: "MongoDB is not connected" });
  }
})

mongo.on("connected", () => {
  if (mongo.readyState === 0) {
    console.log("Connected to MongoDB", mongo.host, mongo.port, mongo.name);
  }
});

app.get("/redis", async (req, res) => {
  const result = await redis.ping();
  if (result === "PONG") {
    res.json({ message: "Redis is connected" });
  } else {
    res.json({ message: "Redis is not connected" });
  }
});

app.listen(3000,()=>{
  console.log("Server is running on port 3000")
})
