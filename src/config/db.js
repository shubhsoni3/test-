const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      userNewUrlParser: true,
      userUnifiedTopology: true,
    });
    console.log(" MongoDb Connected");
  } catch (err) {
    console.error("DB Connection Failed", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
