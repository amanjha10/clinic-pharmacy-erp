import mongoose from "mongoose";

import { getEnv } from "@/lib/env";

const dbConnect = async () => {
  await mongoose.connect(getEnv("MONGODB_URI"));
  return mongoose;
};

export default dbConnect;
