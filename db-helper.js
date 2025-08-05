const { MongoClient } = require("mongodb");
require("dotenv").config();

const client = new MongoClient(process.env.MONGO_URI);
async function connectDB() {
  try {
    // MongoClient is used to connect to MongoDB.
    await client.connect();
    // client.connect() establishes the connection.
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}
connectDB();

module.exports = client;
