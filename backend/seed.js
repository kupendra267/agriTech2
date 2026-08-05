/**
 * Seed Script — Populates the database with 8 sample service cards
 * Uses placeholder images copied from the public folder or downloaded via https
 * Run: node backend/seed.js
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const mongoose = require('mongoose');
const fs = require('fs');
const https = require('https');

// Load models
const ServiceCard = require('./src/models/ServiceCard');

const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Sample service data
const sampleServices = [
  {
    service_provider_name: 'Ravi Kumar Tractors',
    phone: '9876543210',
    service_type: 'Ploughing',
    price_per_hour: 800,
    price_unit: 'per hour',
    description: 'Deep ploughing service with modern John Deere tractor. Experienced in all soil types.',
    availability_status: 'FREE',
    rating: 4.8,
    totalJobs: 124,
    addressText: 'Warangal, Telangana',
    coordinates: [79.5941, 17.9689],
    imageFile: 'ploughing.jpg',
    imageColor: '4CAF50'
  },
  {
    service_provider_name: 'Paddy Transplanting Group',
    phone: '9765432109',
    service_type: 'Transplanting',
    price_per_hour: 1200,
    price_unit: 'per acre',
    description: 'Expert paddy transplanting team of 8 workers. Fast and precise row planting.',
    availability_status: 'FREE',
    rating: 4.6,
    totalJobs: 87,
    addressText: 'Karimnagar, Telangana',
    coordinates: [79.1288, 18.4386],
    imageFile: 'transplanting.jpg',
    imageColor: '8BC34A'
  },
  {
    service_provider_name: 'Suresh Weeding Services',
    phone: '9654321098',
    service_type: 'Weeding',
    price_per_hour: 600,
    price_unit: 'per day',
    description: 'Mechanical and manual weeding for cotton, paddy, and vegetable fields.',
    availability_status: 'BUSY',
    rating: 4.3,
    totalJobs: 62,
    addressText: 'Nizamabad, Telangana',
    coordinates: [78.0941, 18.6725],
    imageFile: 'weeding.jpg',
    imageColor: '009688'
  },
  {
    service_provider_name: 'Anand Harvesting Co.',
    phone: '9543210987',
    service_type: 'Harvesting',
    price_per_hour: 2500,
    price_unit: 'per acre',
    description: 'Combine harvester service for wheat, paddy, and soybean. Fast turnaround.',
    availability_status: 'FREE',
    rating: 4.9,
    totalJobs: 201,
    addressText: 'Medak, Telangana',
    coordinates: [78.2638, 18.0488],
    imageFile: 'harvesting.jpg',
    imageColor: 'FF9800'
  },
  {
    service_provider_name: 'GreenShield Spraying',
    phone: '9432109876',
    service_type: 'Spraying',
    price_per_hour: 450,
    price_unit: 'per acre',
    description: 'Drone and boom sprayer service for pesticide and fertilizer application.',
    availability_status: 'FREE',
    rating: 4.7,
    totalJobs: 156,
    addressText: 'Rangareddy, Telangana',
    coordinates: [78.5496, 17.3298],
    imageFile: 'spraying.jpg',
    imageColor: '2196F3'
  },
  {
    service_provider_name: 'Lakshmi Farm Services',
    phone: '9321098765',
    service_type: 'Ploughing',
    price_per_hour: 700,
    price_unit: 'per hour',
    description: 'Rotavator ploughing for preparing seedbeds. Available weekdays and weekends.',
    availability_status: 'FREE',
    rating: 4.4,
    totalJobs: 93,
    addressText: 'Nalgonda, Telangana',
    coordinates: [79.2677, 17.0576],
    imageFile: 'ploughing2.jpg',
    imageColor: '607D8B'
  },
  {
    service_provider_name: 'Krishna Labor Group',
    phone: '9210987654',
    service_type: 'Weeding',
    price_per_hour: 550,
    price_unit: 'per day',
    description: 'Skilled labor group for intercultural operations. 10+ workers available.',
    availability_status: 'BUSY',
    rating: 4.1,
    totalJobs: 44,
    addressText: 'Khammam, Telangana',
    coordinates: [80.1514, 17.2473],
    imageFile: 'weeding2.jpg',
    imageColor: '795548'
  },
  {
    service_provider_name: 'AgriDrone Solutions',
    phone: '9109876543',
    service_type: 'Spraying',
    price_per_hour: 600,
    price_unit: 'per acre',
    description: 'AI-powered drone spraying with GPS mapping. Cover 4 acres per hour.',
    availability_status: 'FREE',
    rating: 5.0,
    totalJobs: 38,
    addressText: 'Hyderabad, Telangana',
    coordinates: [78.4867, 17.3850],
    imageFile: 'drone.jpg',
    imageColor: '673AB7'
  }
];

// Create a simple colored SVG placeholder image and save it as JPG-like PNG
function createPlaceholderImage(filename, color, serviceType) {
  const filePath = path.join(UPLOADS_DIR, filename);
  if (fs.existsSync(filePath)) return; // don't overwrite

  // Create SVG content as a simple colored placeholder
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:#${color}88;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#bg)"/>
  <rect x="50" y="50" width="700" height="400" rx="20" fill="rgba(255,255,255,0.15)"/>
  <text x="400" y="220" font-family="Arial,sans-serif" font-size="72" fill="white" text-anchor="middle" opacity="0.9">🌾</text>
  <text x="400" y="300" font-family="Arial,sans-serif" font-size="32" fill="white" text-anchor="middle" font-weight="bold">${serviceType}</text>
  <text x="400" y="340" font-family="Arial,sans-serif" font-size="18" fill="rgba(255,255,255,0.8)" text-anchor="middle">Agricultural Service</text>
</svg>`;

  // Save as SVG (browsers render SVGs as images perfectly fine)
  const svgFilename = filename.replace(/\.(jpg|png)$/, '.svg');
  const svgPath = path.join(UPLOADS_DIR, svgFilename);
  fs.writeFileSync(svgPath, svgContent, 'utf8');
  return svgFilename;
}

async function seed() {
  try {
    console.log('🌱 Connecting to MongoDB...');
    let uri = process.env.MONGODB_URI;
    if (!uri || uri.includes('<username>') || uri.includes('your_') || uri === '') {
      uri = 'mongodb://127.0.0.1:27017/farm_db';
      console.log('⚠️ Using fallback local MongoDB connection URI:', uri);
    }
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ Connected to MongoDB');

    // Clear existing service cards
    await ServiceCard.deleteMany({});
    console.log('🗑️  Cleared existing service cards');

    const createdServices = [];

    for (const svc of sampleServices) {
      // Create placeholder SVG image
      const svgFilename = createPlaceholderImage(svc.imageFile, svc.imageColor, svc.service_type);
      const imagePath = `/uploads/${svgFilename || svc.imageFile}`;

      const service = new ServiceCard({
        service_provider_name: svc.service_provider_name,
        phone: svc.phone,
        service_type: svc.service_type,
        price_per_hour: svc.price_per_hour,
        price_unit: svc.price_unit,
        description: svc.description,
        availability_status: svc.availability_status,
        service_image: imagePath,
        rating: svc.rating,
        totalJobs: svc.totalJobs,
        location: {
          type: 'Point',
          coordinates: svc.coordinates,
          addressText: svc.addressText
        }
      });

      await service.save();
      createdServices.push(service.service_provider_name);
      console.log(`✅ Created: ${service.service_provider_name} (${service.service_type})`);
    }

    console.log(`\n🎉 Successfully seeded ${createdServices.length} service cards!`);
    console.log('📋 Services created:', createdServices.join(', '));
    console.log('\n🚀 You can now start the server: npm run dev');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
}

seed();
