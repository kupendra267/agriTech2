const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;
    if (!uri || uri.includes('<username>') || uri.includes('your_') || uri === '') {
      uri = 'mongodb://127.0.0.1:27017/farm_db';
      console.log('⚠️ Using fallback local MongoDB connection URI:', uri);
    }
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('💡 TIP: Please ensure MongoDB is running locally (e.g. net start MongoDB) or configure a valid MONGODB_URI in backend/.env');
    // Don't kill process immediately on seed so we don't crash CLI tools ungracefully, but warn
  }
};

module.exports = connectDB;
