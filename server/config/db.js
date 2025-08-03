const mongoose = require('mongoose');

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Database connected.");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1); // This will crash the app and show the real cause
  }
};

module.exports = connectDb;
