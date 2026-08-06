import React, { useState } from 'react';
import { Bell, CheckCheck, Tractor, TrendingUp, CloudRain, ShieldCheck } from 'lucide-react';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: '🚜 Service Provider En-Route',
      message: 'Sri Krishna Machinery driver has departed for your field location (Hyderabad). ETA: 25 mins.',
      time: '10 mins ago',
      read: false,
      type: 'SERVICE'
    },
    {
      id: 'n-2',
      title: '📈 Mandi Price Alert: Cotton Surging',
      message: 'Warangal Mandi reports Cotton rates up by +₹450/quintal to ₹8,250.',
      time: '2 hours ago',
      read: false,
      type: 'MARKET'
    },
    {
      id: 'n-3',
      title: '🌧️ Heavy Rain Warning (Telangana)',
      message: 'IMD forecasts 35mm rainfall tomorrow. We advise postponing foliar pesticide spraying.',
      time: '5 hours ago',
      read: false,
      type: 'WEATHER'
    },
    {
      id: 'n-4',
      title: '🛡️ Escrow Payout Released',
      message: 'Payment of ₹6,400 for Paddy Transplanting has been successfully credited to provider.',
      time: '1 day ago',
      read: true,
      type: 'PAYMENT'
    }
  ]);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleToggleRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>
            🔔 Notification Center
          </h1>
          <p style={{ margin: '4px 0 0 0', color: '#64748b', fontSize: '14px' }}>
            Real-time updates on machine dispatches, Mandi rates, and weather advisories.
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 18px',
            borderRadius: '12px',
            backgroundColor: '#ffffff',
            border: '1px solid #cbd5e1',
            color: '#047857',
            fontWeight: 700,
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          <CheckCheck size={16} /> Mark All as Read
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => handleToggleRead(n.id)}
            style={{
              backgroundColor: n.read ? '#ffffff' : '#f0fdf4',
              borderRadius: '16px',
              padding: '18px 20px',
              border: n.read ? '1px solid #e2e8f0' : '1.5px solid #a7f3d0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
              <div style={{
                backgroundColor: n.read ? '#f1f5f9' : '#ecfdf5',
                color: n.read ? '#64748b' : '#047857',
                padding: '10px',
                borderRadius: '12px'
              }}>
                <Bell size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 800, color: '#0f172a' }}>
                  {n.title}
                </h4>
                <p style={{ margin: '4px 0 0 0', fontSize: '13.5px', color: '#475569', lineHeight: 1.4 }}>
                  {n.message}
                </p>
                <span style={{ fontSize: '11px', color: '#94a3b8', marginTop: '6px', display: 'inline-block' }}>
                  {n.time}
                </span>
              </div>
            </div>

            {!n.read && (
              <span style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#10b981',
                flexShrink: 0,
                marginTop: '6px'
              }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
