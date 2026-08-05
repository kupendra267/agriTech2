const mongoose = require('mongoose');

const serviceCardSchema = new mongoose.Schema({
  providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  service_provider_name: { type: String, required: true },
  phone: { type: String, default: '' }, // provider contact shown in booking modal
  service_type: {
    type: String,
    required: true,
    enum: ['Ploughing', 'Transplanting', 'Weeding', 'Harvesting', 'Spraying', 'Other']
  },
  price_per_hour: { type: Number, required: true },
  price_unit: {
    type: String,
    enum: ['per hour', 'per acre', 'per day'],
    default: 'per hour'
  },
  availability_status: { type: String, enum: ['FREE', 'BUSY'], default: 'FREE' },
  service_image: { type: String, required: true }, // relative path e.g. /uploads/123.jpg
  description: { type: String, default: '' },
  rating: { type: Number, default: 4.0, min: 1, max: 5 },
  totalJobs: { type: Number, default: 0 },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
    addressText: { type: String, default: '' }
  }
}, { timestamps: true });

serviceCardSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('ServiceCard', serviceCardSchema);