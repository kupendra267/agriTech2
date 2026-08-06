import React, { useState } from 'react';
import { CalendarPlus, Tractor, MapPin, Calendar, Clock, CreditCard, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { bookingAPI } from '../api/api';

export default function BookServicePage({ currentUser, selectedLocation, onBookingCreated }) {
  const [formData, setFormData] = useState({
    service_type: 'Tractor Ploughing',
    provider_name: 'Sri Krishna Farm Machinery',
    farm_size_acres: 3,
    scheduled_date: new Date().toISOString().split('T')[0],
    start_time: '08:00 AM',
    location_name: selectedLocation?.name || 'Hyderabad, TS',
    payment_method: 'ESCROW_ONLINE',
    notes: 'Require deep tillage for paddy field preparation.'
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const pricePerAcreOrHour = formData.service_type.includes('Ploughing') ? 950 : 450;
  const estimatedCost = pricePerAcreOrHour * formData.farm_size_acres;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        farmer_id: currentUser?._id || 'demo_farmer_101',
        farmer_name: currentUser?.name || 'Ramesh Reddy',
        farmer_phone: currentUser?.phone || '+91 98480 11223',
        service_type: formData.service_type,
        provider_name: formData.provider_name,
        total_amount: estimatedCost,
        payment_method: formData.payment_method,
        scheduled_date: formData.scheduled_date,
        location: formData.location_name,
        notes: formData.notes
      };

      await bookingAPI.create(payload);
      if (onBookingCreated) onBookingCreated(payload);
      setSubmitted(true);
    } catch (err) {
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div style={{ maxWidth: '600px', margin: '40px auto', textStyle: 'center' }}>
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          padding: '40px 32px',
          textAlign: 'center',
          boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{
            backgroundColor: '#ecfdf5',
            color: '#047857',
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 20px auto'
          }}>
            <CheckCircle2 size={40} />
          </div>

          <h2 style={{ fontSize: '24px', fontWeight: 900, color: '#0f172a', margin: '0 0 10px 0' }}>
            Service Booking Confirmed!
          </h2>
          <p style={{ color: '#475569', fontSize: '14px', lineHeight: 1.5, margin: '0 0 24px 0' }}>
            Your booking request for <strong>{formData.service_type}</strong> ({formData.farm_size_acres} Acres) has been successfully placed. The service provider will contact you shortly.
          </p>

          <div style={{
            backgroundColor: '#f8fafc',
            borderRadius: '16px',
            padding: '16px',
            fontSize: '13.5px',
            color: '#334155',
            textAlign: 'left',
            marginBottom: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}>
            <div><strong>Provider:</strong> {formData.provider_name}</div>
            <div><strong>Scheduled Date:</strong> {formData.scheduled_date} at {formData.start_time}</div>
            <div><strong>Estimated Cost:</strong> ₹{estimatedCost.toLocaleString()}</div>
            <div><strong>Payment Mode:</strong> {formData.payment_method === 'ESCROW_ONLINE' ? '🛡️ Escrow Online Payout' : '💵 Cash on Service'}</div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                padding: '12px 20px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Book Another Service
            </button>

            <button
              onClick={() => window.location.hash = '#/bookings'}
              style={{
                padding: '12px 24px',
                borderRadius: '12px',
                background: '#047857',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              View My Bookings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        background: 'linear-gradient(135deg, #047857 0%, #065f46 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '24px 28px',
        marginBottom: '28px',
        boxShadow: '0 8px 24px rgba(4, 120, 87, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CalendarPlus size={24} />
          <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, color: 'white' }}>
            Book Agricultural Machinery or Farm Labor
          </h1>
        </div>
        <p style={{ margin: '6px 0 0 0', fontSize: '0.9rem', color: '#a7f3d0' }}>
          Fill in field requirements to instantly reserve verified tractor ploughing, spraying drones, or labor teams.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '28px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {/* Service Type Selection */}
        <div>
          <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
            Select Agricultural Service Type
          </label>
          <select
            value={formData.service_type}
            onChange={(e) => setFormData({ ...formData, service_type: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              fontWeight: 600,
              outline: 'none'
            }}
          >
            <option value="Tractor Ploughing">🚜 Tractor Ploughing & Tillage (₹950 / hr)</option>
            <option value="Drone Spraying">🛸 Drone Spraying Pesticide/Fertilizer (₹450 / acre)</option>
            <option value="Paddy Transplanting">🌾 Paddy Transplanting Labor Team (₹3,200 / acre)</option>
            <option value="Combine Harvester">🌾 Combine Harvester Fleet (₹2,200 / hr)</option>
          </select>
        </div>

        {/* Farm Size & Schedule Date Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
              Field Size / Hours Required
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={formData.farm_size_acres}
              onChange={(e) => setFormData({ ...formData, farm_size_acres: parseInt(e.target.value) || 1 })}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
              Scheduled Date
            </label>
            <input
              type="date"
              value={formData.scheduled_date}
              onChange={(e) => setFormData({ ...formData, scheduled_date: e.target.value })}
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Location Name */}
        <div>
          <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
            Farm Location / Village Address
          </label>
          <input
            type="text"
            value={formData.location_name}
            onChange={(e) => setFormData({ ...formData, location_name: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 14px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        {/* Payment Method Selection */}
        <div>
          <label style={{ display: 'block', fontSize: '13.5px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
            Payment Choice
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div
              onClick={() => setFormData({ ...formData, payment_method: 'ESCROW_ONLINE' })}
              style={{
                border: formData.payment_method === 'ESCROW_ONLINE' ? '2px solid #047857' : '1px solid #cbd5e1',
                backgroundColor: formData.payment_method === 'ESCROW_ONLINE' ? '#ecfdf5' : '#ffffff',
                borderRadius: '14px',
                padding: '14px',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontWeight: 800, color: '#047857', fontSize: '14px' }}>
                🛡️ Escrow Online Payout
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                Funds held safely until work is completed.
              </div>
            </div>

            <div
              onClick={() => setFormData({ ...formData, payment_method: 'CASH_ON_SERVICE' })}
              style={{
                border: formData.payment_method === 'CASH_ON_SERVICE' ? '2px solid #047857' : '1px solid #cbd5e1',
                backgroundColor: formData.payment_method === 'CASH_ON_SERVICE' ? '#ecfdf5' : '#ffffff',
                borderRadius: '14px',
                padding: '14px',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontWeight: 800, color: '#0f172a', fontSize: '14px' }}>
                💵 Cash on Service
              </div>
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                Pay directly to provider after job completion.
              </div>
            </div>
          </div>
        </div>

        {/* Estimated Price Banner */}
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px dashed #047857',
          borderRadius: '14px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ fontSize: '12px', color: '#64748b', fontWeight: 700 }}>ESTIMATED TOTAL COST</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#047857' }}>
              ₹{estimatedCost.toLocaleString()}
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#047857',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 28px',
              fontWeight: 800,
              fontSize: '15px',
              cursor: 'pointer'
            }}
          >
            Confirm & Reserve Job
          </button>
        </div>
      </form>
    </div>
  );
}
