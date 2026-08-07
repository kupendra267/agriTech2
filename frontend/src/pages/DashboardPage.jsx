import React from 'react';
import {
  Tractor,
  CalendarPlus,
  BookOpenCheck,
  CreditCard,
  BarChart3,
  Bell,
  Stethoscope,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  MapPin,
  Clock
} from 'lucide-react';
import WeatherWidget from '../components/WeatherWidget';

export default function DashboardPage({ user, currentRole, selectedLocation, onChangeLocation, bookings = [] }) {
  const isFarmer = currentRole === 'farmer';

  // Stats computation
  const totalBookingsCount = bookings.length > 0 ? bookings.length : 14;
  const activeBookingsCount = bookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS').length || 2;
  const totalSpentOrEarned = isFarmer ? '₹18,450' : '₹1,42,800';

  const defaultRecentActivity = [
    {
      id: 'b-101',
      provider: 'Sri Krishna Farm Machinery',
      service: 'Tractor Ploughing',
      date: 'Today, 09:30 AM',
      amount: '₹2,850',
      status: 'IN_PROGRESS',
      location: selectedLocation?.name || 'Hyderabad, TS'
    },
    {
      id: 'b-102',
      provider: 'Telangana Kisan Drone Services',
      service: 'Drone Spraying (Pesticide)',
      date: 'Yesterday, 04:15 PM',
      amount: '₹1,350',
      status: 'CONFIRMED',
      location: selectedLocation?.name || 'Hyderabad, TS'
    },
    {
      id: 'b-103',
      provider: 'Venkateshwara Paddy Labor',
      service: 'Paddy Transplanting Labor',
      date: '02 Aug 2026',
      amount: '₹6,400',
      status: 'COMPLETED',
      location: 'Warangal, TS'
    }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Top Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 60%, #10b981 100%)',
        borderRadius: '20px',
        padding: '28px 32px',
        color: '#ffffff',
        marginBottom: '28px',
        boxShadow: '0 8px 24px rgba(4, 120, 87, 0.25)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span style={{
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              padding: '4px 10px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.4px'
            }}>
              AGRITECH DASHBOARD
            </span>
            <span style={{ fontSize: '12px', color: '#a7f3d0' }}>📍 {selectedLocation?.name}</span>
          </div>

          <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>
            Welcome back, {user?.name || 'Farmer'}! 👋
          </h1>
          <p style={{ margin: '6px 0 0 0', fontSize: '0.95rem', color: '#d1fae5' }}>
            {isFarmer
              ? 'Manage your agricultural machine bookings, field labor, escrow payments, and live mandi insights.'
              : 'Track your machinery fleet utilization, incoming farmer job requests, and payout status.'}
          </p>
        </div>

        <button
          onClick={() => window.location.hash = '#/book-service'}
          style={{
            backgroundColor: '#ffffff',
            color: '#047857',
            border: 'none',
            borderRadius: '14px',
            padding: '12px 24px',
            fontWeight: 800,
            fontSize: '15px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            whiteSpace: 'nowrap'
          }}
        >
          <CalendarPlus size={18} /> Book New Service
        </button>
      </div>

      {/* Live Agricultural Weather Advisory Widget */}
      <WeatherWidget
        location={selectedLocation}
        onLocationChange={onChangeLocation}
      />

      {/* Overview Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '20px',
        marginBottom: '28px'
      }}>
        {/* Active Jobs */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Active Bookings
            </span>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              {activeBookingsCount} Jobs
            </div>
            <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 700 }}>
              ● 1 In Progress Now
            </span>
          </div>
          <div style={{ backgroundColor: '#ecfdf5', padding: '12px', borderRadius: '14px', color: '#047857' }}>
            <Tractor size={26} />
          </div>
        </div>

        {/* Total Bookings */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Total Services
            </span>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              {totalBookingsCount}
            </div>
            <span style={{ fontSize: '11px', color: '#2563eb', fontWeight: 700 }}>
              +3 this month
            </span>
          </div>
          <div style={{ backgroundColor: '#eff6ff', padding: '12px', borderRadius: '14px', color: '#2563eb' }}>
            <BookOpenCheck size={26} />
          </div>
        </div>

        {/* Total Spent / Earned */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              {isFarmer ? 'Total Spent' : 'Total Earnings'}
            </span>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              {totalSpentOrEarned}
            </div>
            <span style={{ fontSize: '11px', color: '#047857', fontWeight: 700 }}>
              🛡️ Escrow Protected
            </span>
          </div>
          <div style={{ backgroundColor: '#f0fdf4', padding: '12px', borderRadius: '14px', color: '#047857' }}>
            <CreditCard size={26} />
          </div>
        </div>

        {/* Notifications Alert */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
              Unread Alerts
            </span>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '4px' }}>
              3 New
            </div>
            <span style={{ fontSize: '11px', color: '#d97706', fontWeight: 700 }}>
              Weather & Price alerts
            </span>
          </div>
          <div style={{ backgroundColor: '#fffbe6', padding: '12px', borderRadius: '14px', color: '#d97706' }}>
            <Bell size={26} />
          </div>
        </div>
      </div>

      {/* Quick Actions Shortcuts */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#0f172a', marginBottom: '14px' }}>
          ⚡ Quick Action Shortcuts
        </h3>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px'
        }}>
          <button
            onClick={() => window.location.hash = '#/services'}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: '#ecfdf5', color: '#047857', padding: '10px', borderRadius: '12px' }}>
              <Tractor size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>Browse Services</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Tractors, Drones & Labor</div>
            </div>
          </button>

          <button
            onClick={() => window.location.hash = '#/fertilizers'}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: '#ecfdf5', color: '#10b981', padding: '10px', borderRadius: '12px' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>Buy Fertilizers</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Compare IFFCO & store rates</div>
            </div>
          </button>

          <button
            onClick={() => window.location.hash = '#/disease-doctor'}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: '#f0fdf4', color: '#10b981', padding: '10px', borderRadius: '12px' }}>
              <Stethoscope size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>Crop Disease Doctor</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Scan leaf image for cure</div>
            </div>
          </button>

          <button
            onClick={() => window.location.hash = '#/market-prices'}
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
              textAlign: 'left'
            }}
          >
            <div style={{ backgroundColor: '#eff6ff', color: '#2563eb', padding: '10px', borderRadius: '12px' }}>
              <TrendingUp size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a' }}>Live Mandi Prices</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Paddy, Cotton & Chilli</div>
            </div>
          </button>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        padding: '24px',
        boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
            📋 Recent Service Activity
          </h3>
          <button
            onClick={() => window.location.hash = '#/bookings'}
            style={{
              background: 'none',
              border: 'none',
              color: '#047857',
              fontWeight: 700,
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            View All Bookings <ArrowRight size={16} />
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '12px', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 16px' }}>Service & Provider</th>
                <th style={{ padding: '12px 16px' }}>Schedule Date</th>
                <th style={{ padding: '12px 16px' }}>Location</th>
                <th style={{ padding: '12px 16px' }}>Total Amount</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {defaultRecentActivity.map((act) => (
                <tr key={act.id} style={{ borderBottom: '1px solid #f8fafc', fontSize: '14px' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#0f172a' }}>
                    {act.service}
                    <div style={{ fontSize: '12px', fontWeight: 500, color: '#64748b' }}>{act.provider}</div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={14} color="#94a3b8" /> {act.date}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} color="#047857" /> {act.location}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 800, color: '#047857' }}>
                    {act.amount}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                      backgroundColor: act.status === 'IN_PROGRESS' ? '#fffbe6' : act.status === 'CONFIRMED' ? '#ecfdf5' : '#f1f5f9',
                      color: act.status === 'IN_PROGRESS' ? '#d97706' : act.status === 'CONFIRMED' ? '#047857' : '#475569',
                      border: act.status === 'IN_PROGRESS' ? '1px solid #fde68a' : act.status === 'CONFIRMED' ? '1px solid #a7f3d0' : '1px solid #cbd5e1'
                    }}>
                      {act.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
