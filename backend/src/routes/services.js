const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const ServiceCard = require('../models/ServiceCard');

// POST /api/services — Create a new service listing with image upload
router.post('/', upload.single('service_image'), async (req, res) => {
  try {
    const {
      service_provider_name,
      phone,
      service_type,
      price_per_hour,
      price_unit,
      description,
      longitude,
      latitude,
      addressText,
      availability_status
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Please upload a service image.' });
    }

    if (!service_provider_name || !service_type || !price_per_hour) {
      return res.status(400).json({ error: 'Provider name, service type, and price are required.' });
    }

    const newService = new ServiceCard({
      service_provider_name,
      phone: phone || '',
      service_type,
      price_per_hour: Number(price_per_hour),
      price_unit: price_unit || 'per hour',
      description: description || '',
      availability_status: availability_status || 'FREE',
      service_image: `/uploads/${req.file.filename}`,
      location: {
        type: 'Point',
        coordinates: [parseFloat(longitude) || 78.4867, parseFloat(latitude) || 17.3850],
        addressText: addressText || 'Local Region'
      }
    });

    await newService.save();
    res.status(201).json({ message: 'Service card created successfully!', service: newService });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/services — Get service cards with optional filters
router.get('/', async (req, res) => {
  try {
    const { service_type, availability_status, longitude, latitude, maxDistance } = req.query;
    let query = {};

    if (service_type && service_type !== 'All') query.service_type = service_type;
    if (availability_status && availability_status !== 'All') query.availability_status = availability_status;

    // Geo-spatial filter: find services near given coordinates
    if (longitude && latitude) {
      query.location = {
        $nearSphere: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)]
          },
          $maxDistance: parseInt(maxDistance) || 50000 // default 50km in meters
        }
      };
    }

    const services = await ServiceCard.find(query).sort({ createdAt: -1 }).limit(50);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/services/:id — Get a single service card
router.get('/:id', async (req, res) => {
  try {
    const service = await ServiceCard.findById(req.params.id);
    if (!service) return res.status(404).json({ error: 'Service not found.' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /api/services/:id/status — Toggle availability status
router.patch('/:id/status', async (req, res) => {
  try {
    const { availability_status } = req.body;
    const service = await ServiceCard.findByIdAndUpdate(
      req.params.id,
      { availability_status },
      { new: true }
    );
    if (!service) return res.status(404).json({ error: 'Service not found.' });
    res.json({ message: 'Status updated.', service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
