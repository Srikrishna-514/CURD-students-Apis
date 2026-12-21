const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

async function connectDB() {
  await mongoose.connect(process.env.uri, {
    dbName: "StudentDemo",
  });

  console.log("db connected successfully");
}

module.exports = connectDB;
