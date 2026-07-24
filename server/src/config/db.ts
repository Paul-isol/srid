import mongoose from "mongoose";
import dns from "dns";

// Configure public DNS servers to resolve MongoDB Atlas SRV records
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function connectDB() {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI!);
    console.log(`Database connected: ${connection.connection.host}`);
  } catch (err) {
    console.error(`Database connection failed: ${err}`);
    process.exit(1);
  }
}
