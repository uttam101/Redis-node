import mongoose from "mongoose";

export const mongo = mongoose.createConnection("mongodb://localhost:27017/mydb");