const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const ServiceCard = require('../models/ServiceCard');

// POST /api/bookings — Create a new booking
router.post('/', async (req, res) => {
  try {
    const {
      serviceId,
      farmerId,
      farmerName,
      farmerPhone,
      scheduledDate,
      scheduledTimeSlot,
      fieldLocation,
      paymentType,
      notes
    } = req.body;

    if (!serviceId || !farmerName || !farmerPhone || !scheduledDate || !paymentType) {
      return res.status(400).json({ error: 'Missing required booking fields.' });
    }

    // Fetch service details for snapshot
    const service = await ServiceCard.findById(serviceId);
    if (!service) return res.status(404).json({ error: 'Service not found.' });

    const booking = new Booking({
      serviceId,
      farmerId: farmerId || null,
      farmerName,
      farmerPhone,
      serviceName: service.service_type,
      serviceType: service.service_type,
      providerName: service.service_provider_name,
      providerPhone: service.phone,
      scheduledDate: new Date(scheduledDate),
      scheduledTimeSlot: scheduledTimeSlot || 'Morning (6AM–12PM)',
      fieldLocation: fieldLocation || '',
      paymentType,
      paymentStatus: paymentType === 'ONLINE_ESCROW' ? 'PENDING' : 'PENDING',
      totalAmount: service.price_per_hour,
      notes: notes || ''
    });

    await booking.save();

    res.status(201).json({ message: 'Booking confirmed!', booking });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/bookings/farmer/:farmerId — Get bookings for a farmer
router.get('/farmer/:farmerId', async (req, res) => {
  try {
    const bookings = await Booking.find({ farmerId: req.params.farmerId })
      .populate('serviceId', 'service_provider_name service_type price_per_hour service_image location')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/bookings — List all bookings (admin use / provider view)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(100);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
