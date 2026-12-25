import mongoose from "mongoose";

let connectionPromise = null;

// Vercel's MongoDB Atlas integration provides MONGODB_URI.
export const mongoUri = () => process.env.MONGO_URI || process.env.MONGODB_URI;

export default async function connectDB() {
  if (!mongoUri()) {
    throw new Error("MONGO_URI is missing. Set it in the backend environment.");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(mongoUri())
      .then((m) => {
        console.log("MongoDB connected");
        return m.connection;
      })
      .catch((error) => {
        connectionPromise = null;
        throw error;
      });
  }

  return connectionPromise;
}
