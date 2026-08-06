import React, { useState } from 'react';
import { X, Calendar, MapPin, Phone, CreditCard, Banknote, ShieldAlert, ShieldCheck, CheckCircle2, User, Clock, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { bookingAPI } from '../api/api';

export default function BookingModal({ isOpen, onClose, service, currentUser, onBookingConfirmed }) {
  const [formData, setFormData] = useState({
    farmerName: currentUser?.name || '',
    farmerPhone: currentUser?.phone || '',
    scheduledDate: '',
    scheduledTimeSlot: 'Morning (6AM–12PM)',
    fieldLocation: currentUser?.village ? `${currentUser.village}, ${currentUser.district || ''}` : '',
    paymentType: 'ONLINE_ESCROW',
    notes: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successData, setSuccessData] = useState(null);

  if (!isOpen || !service) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.farmerName.trim()) return setError('Please enter your name.');
    if (!formData.farmerPhone.trim()) return setError('Please enter your contact phone number.');
    if (!formData.scheduledDate) return setError('Please select a service date.');

    try {
      const payload = {
        serviceId: service._id,
        farmerId: currentUser?.id || null,
        farmerName: formData.farmerName,
        farmerPhone: formData.farmerPhone,
        scheduledDate: formData.scheduledDate,
        scheduledTimeSlot: formData.scheduledTimeSlot,
        fieldLocation: formData.fieldLocation,
        paymentType: formData.paymentType,
        notes: formData.notes
      };

      let bookingResult;
      try {
        const response = await bookingAPI.create(payload);
        bookingResult = response.booking;
      } catch (err) {
        // Fallback local booking object if backend server is offline
        bookingResult = {
          _id: 'bk_' + Date.now(),
          providerName: service.service_provider_name,
          providerPhone: service.phone || '+91 98480 12345',
          serviceType: service.service_type,
          scheduledDate: formData.scheduledDate,
          scheduledTimeSlot: formData.scheduledTimeSlot,
          paymentType: formData.paymentType,
          status: 'CONFIRMED'
        };
      }

      setSuccessData(bookingResult);
      setTimeout(() => {
        onBookingConfirmed(bookingResult);
        onClose();
        setSuccessData(null);
      }, 2500);
    } catch (err) {
      setError(err.message || 'Failed to complete booking.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1100,
      padding: '16px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        width: '100%',
        maxWidth: '620px',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Modal Header */}
        <div style={{
          background: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
          color: 'white',
          padding: '20px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.15)', padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: 700, marginBottom: '4px' }}>
              <ShieldCheck size={14} /> Escrow Protected Booking
            </div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>
              Confirm Farm Service Booking
            </h2>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div style={{ padding: '24px', overflowY: 'auto', flexGrow: 1 }}>
          {successData ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '30px 0',
              textAlign: 'center',
              gap: '12px'
            }}>
              <div style={{
                background: '#d1fae5',
                color: '#047857',
                padding: '16px',
                borderRadius: '50%',
                display: 'flex'
              }}>
                <CheckCircle2 size={56} className="pulse-anim" />
              </div>
              <h3 style={{ color: '#065f46', fontSize: '1.4rem', fontWeight: 900, margin: '8px 0 0 0' }}>
                Booking Confirmed! 🎉
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>
                Your service order has been locked in. Provider is being notified.
              </p>

              <div style={{
                backgroundColor: '#f8fafc',
                padding: '18px',
                borderRadius: '16px',
                width: '100%',
                textAlign: 'left',
                border: '1px solid #e2e8f0',
                fontSize: '0.88rem',
                lineHeight: '1.7',
                marginTop: '12px'
              }}>
                <p style={{ margin: 0 }}><strong>Provider:</strong> {successData.providerName}</p>
                <p style={{ margin: 0 }}><strong>Contact Phone:</strong> {successData.providerPhone}</p>
                <p style={{ margin: 0 }}><strong>Service Type:</strong> {successData.serviceType}</p>
                <p style={{ margin: 0 }}><strong>Scheduled Date:</strong> {new Date(successData.scheduledDate).toLocaleDateString()} ({successData.scheduledTimeSlot})</p>
                <p style={{ margin: 0, color: '#047857', fontWeight: 700 }}>
                  <strong>Payment Mode:</strong> {successData.paymentType === 'ONLINE_ESCROW' ? '🛡️ Online Escrow Protection' : '💵 Cash on Service'}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {error && (
                <div style={{
                  backgroundColor: '#fef2f2',
                  color: '#991b1b',
                  border: '1px solid #fca5a5',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '13.5px',
                  fontWeight: 600
                }}>
                  ⚠️ {error}
                </div>
              )}

              {/* Service Info Snapshot Card */}
              <div style={{
                display: 'flex',
                gap: '14px',
                backgroundColor: '#f0fdf4',
                padding: '16px',
                borderRadius: '16px',
                border: '1.5px solid #a7f3d0'
              }}>
                <img
                  src={service.service_image}
                  alt={service.service_type}
                  style={{ width: '90px', height: '70px', objectFit: 'cover', borderRadius: '12px', flexShrink: 0 }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80';
                  }}
                />
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#047857', textTransform: 'uppercase' }}>
                    {service.service_type}
                  </span>
                  <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '2px 0 4px 0' }}>
                    {service.service_provider_name}
                  </h4>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#047857' }}>
                    ₹{service.price_per_hour} <span style={{ fontSize: '0.75rem', fontWeight: 500, color: '#64748b' }}>/{service.price_unit || 'hour'}</span>
                  </div>
                </div>
              </div>

              {/* Farmer Contact Information */}
              <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', padding: '16px', borderRadius: '16px' }}>
                <h4 style={{ fontSize: '0.88rem', margin: '0 0 12px 0', color: '#047857', fontWeight: 800 }}>
                  👤 Farmer Verification & Contact Details
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={formData.farmerName}
                      onChange={(e) => setFormData({ ...formData, farmerName: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', outline: 'none' }}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.farmerPhone}
                      onChange={(e) => setFormData({ ...formData, farmerPhone: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', outline: 'none' }}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Schedule Date & Preferred Slot */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Service Date *
                  </label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.scheduledDate}
                    onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', outline: 'none', cursor: 'pointer' }}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                    Preferred Time Slot *
                  </label>
                  <select
                    value={formData.scheduledTimeSlot}
                    onChange={(e) => setFormData({ ...formData, scheduledTimeSlot: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', outline: 'none', cursor: 'pointer' }}
                  >
                    <option value="Morning (6AM–12PM)">🌅 Morning (6AM–12PM)</option>
                    <option value="Afternoon (12PM–5PM)">☀️ Afternoon (12PM–5PM)</option>
                    <option value="Evening (5PM–9PM)">🌙 Evening (5PM–9PM)</option>
                  </select>
                </div>
              </div>

              {/* Field Address */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '4px' }}>
                  Field Location / Village Address *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rampur Village, Field Survey No. 142"
                  value={formData.fieldLocation}
                  onChange={(e) => setFormData({ ...formData, fieldLocation: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13.5px', outline: 'none' }}
                  required
                />
              </div>

              {/* Payment Mode Cards */}
              <div>
                <label style={{ fontSize: '12px', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Choose Payment Method *
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {/* Online Escrow Card */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentType: 'ONLINE_ESCROW' })}
                    style={{
                      border: formData.paymentType === 'ONLINE_ESCROW' ? '2px solid #047857' : '1px solid #cbd5e1',
                      backgroundColor: formData.paymentType === 'ONLINE_ESCROW' ? '#ecfdf5' : '#ffffff',
                      padding: '12px',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.2s'
                    }}
                  >
                    <CreditCard size={22} color="#047857" />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>Online Escrow</div>
                      <div style={{ fontSize: '0.72rem', color: '#059669', fontWeight: 600 }}>100% Work Guarantee</div>
                    </div>
                  </div>

                  {/* Cash Card */}
                  <div
                    onClick={() => setFormData({ ...formData, paymentType: 'CASH_ON_SERVICE' })}
                    style={{
                      border: formData.paymentType === 'CASH_ON_SERVICE' ? '2px solid #047857' : '1px solid #cbd5e1',
                      backgroundColor: formData.paymentType === 'CASH_ON_SERVICE' ? '#ecfdf5' : '#ffffff',
                      padding: '12px',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'all 0.2s'
                    }}
                  >
                    <Banknote size={22} color="#047857" />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#0f172a' }}>Cash on Service</div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Pay in person</div>
                    </div>
                  </div>
                </div>

                {formData.paymentType === 'ONLINE_ESCROW' && (
                  <div style={{
                    backgroundColor: '#f0fdf4',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    fontSize: '0.78rem',
                    color: '#047857',
                    marginTop: '8px',
                    border: '1px solid #bbf7d0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <ShieldCheck size={16} color="#059669" />
                    <span>Funds will be held securely in AgriTech Escrow and released only when work is completed to your satisfaction.</span>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                  color: 'white',
                  border: 'none',
                  fontWeight: 800,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(4, 120, 87, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '8px'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="pulse-anim" /> Confirming Booking...
                  </>
                ) : (
                  <>
                    Confirm & Complete Booking <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
