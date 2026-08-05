const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ServiceCard',
    required: true
  },
  farmerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  // Farmer contact details (filled in booking form)
  farmerName: { type: String, required: true },
  farmerPhone: { type: String, required: true },
  // Service snapshot at time of booking
  serviceName: { type: String },
  serviceType: { type: String },
  providerName: { type: String },
  providerPhone: { type: String },
  // Scheduling
  scheduledDate: { type: Date, required: true },
  scheduledTimeSlot: { type: String, default: 'Morning (6AM–12PM)' },
  fieldLocation: { type: String, default: '' },
  // Payment
  paymentType: {
    type: String,
    enum: ['ONLINE_ESCROW', 'CASH_ON_SERVICE'],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['PENDING', 'PAID', 'RELEASED'],
    default: 'PENDING'
  },
  // Job status
  status: {
    type: String,
    enum: ['PENDING', 'CONFIRMED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED'],
    default: 'PENDING'
  },
  totalAmount: { type: Number, default: 0 },
  notes: { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
