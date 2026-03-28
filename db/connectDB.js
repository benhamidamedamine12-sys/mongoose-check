// db/connectDB.js
const mongoose = require("mongoose");
require("dotenv").config();

/**
 * Établit la connexion à MongoDB Atlas (version moderne, sans options obsolètes)
 */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB connecté avec succès");
  } catch (err) {
    console.error("❌ Erreur de connexion MongoDB :", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
