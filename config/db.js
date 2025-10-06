const mongoose = require("mongoose");
const dns = require("dns");

// Force Node to use public DNS resolvers for SRV lookups
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  try {
    // Choose DB based on NODE_ENV
    const MONGO_URI =
      process.env.NODE_ENV === "production"
        ? process.env.MONGODB_URL_PROD
        : process.env.MONGODB_URL_DEV;

    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✅ MongoDB Connected (${process.env.NODE_ENV})`);
  } catch (err) {
    console.error("❌ MongoDB Error: ", err);
    process.exit(1);
  }
};

module.exports = connectDB;
