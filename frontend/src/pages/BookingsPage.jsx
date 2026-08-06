import React, { useState } from 'react';
import { BookOpenCheck, Tractor, MapPin, Clock, Navigation, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import ProviderTrackerModal from '../components/ProviderTrackerModal';

export default function BookingsPage({ selectedLocation }) {
  const [activeTab, setActiveTab] = useState('ALL');
  const [trackingBooking, setTrackingBooking] = useState(null);

  const [bookingsList, setBookingsList] = useState([
    {
      _id: 'bk-201',
      service_type: 'Tractor Ploughing',
      provider_name: 'Sri Krishna Farm Machinery',
      phone: '+91 98480 12345',
      scheduled_date: 'Today, 09:30 AM',
      location: selectedLocation?.name || 'Hyderabad, TS',
      amount: 2850,
      status: 'IN_PROGRESS',
      payment_method: 'ESCROW_ONLINE'
    },
    {
      _id: 'bk-202',
      service_type: 'Drone Spraying (Pesticide)',
      provider_name: 'Telangana Kisan Drone Services',
      phone: '+91 98480 54321',
      scheduled_date: 'Tomorrow, 07:00 AM',
      location: selectedLocation?.name || 'Hyderabad, TS',
      amount: 1350,
      status: 'CONFIRMED',
      payment_method: 'ESCROW_ONLINE'
    },
    {
      _id: 'bk-203',
      service_type: 'Paddy Transplanting Labor',
      provider_name: 'Venkateshwara Paddy Labor Group',
      phone: '+91 98480 98765',
      scheduled_date: '02 Aug 2026',
      location: 'Warangal, TS',
      amount: 6400,
      status: 'COMPLETED',
      payment_method: 'CASH_ON_SERVICE'
    }
  ]);

  const filteredBookings = bookingsList.filter(b => {
    if (activeTab === 'ALL') return true;
    return b.status === activeTab;
  });

  const handleCancelBooking = (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      setBookingsList(prev => prev.map(b => b._id === id ? { ...b, status: 'CANCELLED' } : b));
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '28px',
        marginBottom: '28px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpenCheck size={24} color="#34d399" />
            <h1 style={{ margin: 0, fontSize: '1.7rem', fontWeight: 800, color: 'white' }}>
              My Service Bookings & Field Dispatch
            </h1>
          </div>
          <p style={{ margin: '6px 0 0 0', fontSize: '0.9rem', color: '#94a3b8' }}>
            Track live machine arrival, manage job status, and inspect Escrow payment receipts.
          </p>
        </div>

        <button
          onClick={() => window.location.hash = '#/book-service'}
          style={{
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            padding: '12px 20px',
            fontWeight: 800,
            fontSize: '14px',
            cursor: 'pointer'
          }}
        >
          + New Booking
        </button>
      </div>

      {/* Tabs Filter */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['ALL', 'IN_PROGRESS', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: activeTab === tab ? '1.5px solid #047857' : '1px solid #cbd5e1',
              backgroundColor: activeTab === tab ? '#ecfdf5' : '#ffffff',
              color: activeTab === tab ? '#047857' : '#64748b',
              fontWeight: 700,
              fontSize: '13px',
              cursor: 'pointer'
            }}
          >
            {tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filteredBookings.map((b) => (
          <div
            key={b._id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '18px',
              padding: '24px',
              border: '1px solid #e2e8f0',
              boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '20px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                backgroundColor: '#ecfdf5',
                color: '#047857',
                padding: '14px',
                borderRadius: '16px',
                display: 'flex'
              }}>
                <Tractor size={28} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 800, color: '#0f172a' }}>
                    {b.service_type}
                  </h3>
                  <span style={{
                    padding: '3px 10px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    fontWeight: 800,
                    backgroundColor: b.status === 'IN_PROGRESS' ? '#fffbe6' : b.status === 'CONFIRMED' ? '#ecfdf5' : b.status === 'COMPLETED' ? '#f0fdf4' : '#fef2f2',
                    color: b.status === 'IN_PROGRESS' ? '#d97706' : b.status === 'CONFIRMED' ? '#047857' : b.status === 'COMPLETED' ? '#059669' : '#dc2626'
                  }}>
                    {b.status}
                  </span>
                </div>
                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                  Provider: <strong>{b.provider_name}</strong> ({b.phone})
                </div>
                <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '12.5px', color: '#475569' }}>
                  <span><Clock size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {b.scheduled_date}</span>
                  <span><MapPin size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> {b.location}</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#047857' }}>
                  ₹{b.amount.toLocaleString()}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                  {b.payment_method === 'ESCROW_ONLINE' ? '🛡️ Escrow Payout' : '💵 Cash on Delivery'}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {b.status === 'IN_PROGRESS' && (
                  <button
                    onClick={() => setTrackingBooking(b)}
                    style={{
                      backgroundColor: '#047857',
                      color: 'white',
                      border: 'none',
                      borderRadius: '10px',
                      padding: '8px 14px',
                      fontSize: '12.5px',
                      fontWeight: 800,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Navigation size={14} /> Track Live GPS
                  </button>
                )}

                {(b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS') && (
                  <button
                    onClick={() => handleCancelBooking(b._id)}
                    style={{
                      backgroundColor: '#fff1f2',
                      color: '#e11d48',
                      border: '1px solid #fecdd3',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      fontSize: '12px',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {trackingBooking && (
        <ProviderTrackerModal
          booking={trackingBooking}
          onClose={() => setTrackingBooking(null)}
        />
      )}
    </div>
  );
}
