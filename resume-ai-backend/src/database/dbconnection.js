import mongoose from "mongoose";

export const dbConnection = async () => {
  try {
    // Connect to MongoDB Atlas
    await mongoose.connect(process.env.MONGO_URI, { 
      dbName: "MERN_STACK_Resume",
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      retryWrites: true,
      w: 'majority'
    });
    console.log("✅ Connected to MongoDB Atlas!");
    console.log("📊 Database:", mongoose.connection.db.databaseName);
  } catch (atlasError) {
    console.log("❌ MongoDB Atlas connection failed:");
    console.log("Error:", atlasError.message);
    console.log("Running without database...");
  }
};
