/**
 * Robust Integration Test Script
 * Gracefully tests both Atlas (with fallback) and Gemini API chatbot capabilities.
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load models
const User = require('./src/models/User');
const ServiceCard = require('./src/models/ServiceCard');
const Booking = require('./src/models/Booking');
const Chat = require('./src/models/Chat');

async function testDatabase() {
  console.log('🔌 Step 1: Testing MongoDB Atlas Connection...');
  const atlasUri = process.env.MONGODB_URI;
  console.log(`Configured URI: ${atlasUri}`);

  let connected = false;
  try {
    await mongoose.connect(atlasUri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ Connected to MongoDB Atlas successfully!');
    connected = true;
  } catch (err) {
    console.error('❌ MongoDB Atlas Connection Failed:', err.message);
    console.log('\n🔄 Attempting Fallback to Local MongoDB...');
    try {
      await mongoose.connect('mongodb://127.0.0.1:27017/farm_db', { serverSelectionTimeoutMS: 5000 });
      console.log('✅ Connected to Local MongoDB fallback successfully!');
      connected = true;
    } catch (localErr) {
      console.error('❌ Local MongoDB Connection Failed:', localErr.message);
    }
  }

  if (!connected) {
    console.log('⚠️ Skipping database schema tests due to connection failure.');
    return false;
  }

  try {
    // Clean old test objects if any
    await User.deleteMany({ phone: '9999999999' });
    await Booking.deleteMany({ farmerPhone: '9999999999' });

    console.log('💾 Step 2: Testing User Schema creation...');
    const testUser = await User.create({
      name: 'Test Farmer',
      phone: '9999999999',
      password: 'password123',
      roles: ['farmer', 'provider'],
      village: 'Testpur',
      district: 'Testerabad',
      upiId: 'test@upi'
    });
    console.log('✅ User schema saved successfully. ID:', testUser._id);

    console.log('💾 Step 3: Testing Service Card Schema creation...');
    const testService = await ServiceCard.create({
      providerId: testUser._id,
      service_provider_name: 'Test Provider',
      phone: '9999999999',
      service_type: 'Ploughing',
      price_per_hour: 500,
      price_unit: 'per hour',
      availability_status: 'FREE',
      service_image: '/uploads/test.jpg',
      location: {
        type: 'Point',
        coordinates: [78.4867, 17.3850],
        addressText: 'Hyderabad Test Area'
      }
    });
    console.log('✅ Service Card schema saved successfully. ID:', testService._id);

    console.log('💾 Step 4: Testing Booking Schema creation...');
    const testBooking = await Booking.create({
      serviceId: testService._id,
      farmerId: testUser._id,
      farmerName: testUser.name,
      farmerPhone: testUser.phone,
      serviceName: testService.service_type,
      serviceType: testService.service_type,
      providerName: testService.service_provider_name,
      providerPhone: testService.phone,
      scheduledDate: new Date(),
      scheduledTimeSlot: 'Morning (6AM–12PM)',
      fieldLocation: 'Test Field Area',
      paymentType: 'ONLINE_ESCROW',
      totalAmount: 500
    });
    console.log('✅ Booking schema saved successfully. ID:', testBooking._id);

    console.log('💾 Step 5: Testing Chat history Schema creation...');
    const testChat = await Chat.create({
      sessionId: 'test-session-123',
      userId: testUser._id,
      messages: [
        { role: 'user', content: 'What is the best fertilizer for cotton?' },
        { role: 'bot', content: 'Use NPK fertilizer in balanced ratios.' }
      ]
    });
    console.log('✅ Chat history schema saved successfully. SessionId:', testChat.sessionId);

    // Clean up
    await User.deleteOne({ _id: testUser._id });
    await ServiceCard.deleteOne({ _id: testService._id });
    await Booking.deleteOne({ _id: testBooking._id });
    await Chat.deleteOne({ _id: testChat._id });
    console.log('🗑️ Cleaned up test database entries successfully.');
    return true;
  } catch (schemaErr) {
    console.error('❌ Database schema test failed:', schemaErr.message);
    return false;
  } finally {
    await mongoose.disconnect();
  }
}

async function testGeminiChatbot() {
  console.log('\n🤖 Step 6: Testing Google Gemini AI Chatbot query...');
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.includes('your_google_gemini_api_key_here')) {
    console.error('❌ Gemini API key is not configured in .env file.');
    return false;
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' });
    const prompt = 'Hello! Answer in 1 short sentence: What is the main cash crop of Telangana?';
    
    console.log(`Sending query to Gemini: "${prompt}"`);
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    console.log('✅ Gemini Response received successfully!');
    console.log(`💬 KisanBot reply: "${responseText.trim()}"`);
    return true;
  } catch (error) {
    console.error('❌ Gemini API query failed:', error.message);
    return false;
  }
}

async function main() {
  console.log('=== AgriTech Backend Integration Test ===');
  const dbOk = await testDatabase();
  const aiOk = await testGeminiChatbot();

  console.log('\n=== Test Verification Summary ===');
  console.log(`Database Schema Storing Operations: ${dbOk ? '✅ PASSED' : '❌ FAILED'}`);
  console.log(`Gemini Chatbot Query API:         ${aiOk ? '✅ PASSED' : '❌ FAILED'}`);
  
  if (dbOk && aiOk) {
    console.log('\n🎉 ALL PASS!');
  } else {
    console.log('\n⚠️ Some verification checks did not pass. Review details above.');
  }
  process.exit(0);
}

main();
