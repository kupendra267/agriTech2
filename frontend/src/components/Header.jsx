import React from 'react';
import { Menu, MapPin, Bell, User, LogOut, Stethoscope, TrendingUp, Search, ShieldCheck, Smartphone } from 'lucide-react';

export default function Header({
  user,
  onLogout,
  onToggleRole,
  currentRole,
  selectedLocation,
  onChangeLocation,
  onToggleSidebar,
  onOpenSms,
  unreadCount = 3
}) {
  const locations = [
    { name: 'Hyderabad, Telangana', coords: [78.4867, 17.3850] },
    { name: 'Warangal, Telangana', coords: [79.5941, 17.9689] },
    { name: 'Guntur, Andhra Pradesh', coords: [80.4365, 16.3067] },
    { name: 'Karimnagar, Telangana', coords: [79.1288, 18.4386] },
    { name: 'Nizamabad, Telangana', coords: [78.0941, 18.6725] },
    { name: 'Vijayawada, Andhra Pradesh', coords: [80.6480, 16.5062] }
  ];

  return (
    <header style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
      height: '68px',
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px'
    }}>
      {/* Left Area: Mobile Hamburger Toggle + Quick Services Links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          onClick={onToggleSidebar}
          style={{
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '10px',
            padding: '8px',
            cursor: 'pointer',
            color: '#334155',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          title="Toggle Navigation Menu"
        >
          <Menu size={20} />
        </button>

        {/* Quick Shortcuts */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => window.location.hash = '#/disease-doctor'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              fontSize: '13px',
              fontWeight: 600,
              color: '#047857',
              cursor: 'pointer'
            }}
          >
            <Stethoscope size={15} color="#047857" /> Crop Doctor
          </button>

          <button
            onClick={() => window.location.hash = '#/market-prices'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              background: '#ffffff',
              fontSize: '13px',
              fontWeight: 600,
              color: '#2563eb',
              cursor: 'pointer'
            }}
          >
            <TrendingUp size={15} color="#2563eb" /> Mandi Rates
          </button>
        </div>
      </div>

      {/* Right Area: Location Selector, SMS Gateway, Notifications & Sign In/Sign Up */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {/* Real-Time SMS Dispatcher Button */}
        <button
          onClick={onOpenSms}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '20px',
            border: '1.5px solid #a7f3d0',
            backgroundColor: '#ecfdf5',
            color: '#047857',
            fontSize: '12.5px',
            fontWeight: 800,
            cursor: 'pointer'
          }}
          title="Dispatch Real-Time SMS to Mobile Number"
        >
          <Smartphone size={15} color="#047857" /> Real-Time SMS
        </button>

        {/* Manual Location Dropdown */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          backgroundColor: '#f8fafc',
          padding: '6px 12px',
          borderRadius: '20px',
          border: '1px solid #cbd5e1',
          fontSize: '12.5px',
          fontWeight: 600
        }}>
          <MapPin size={14} color="#047857" style={{ flexShrink: 0 }} />
          <select
            value={selectedLocation?.name || 'Hyderabad, Telangana'}
            onChange={(e) => {
              const loc = locations.find(l => l.name === e.target.value);
              if (loc && onChangeLocation) onChangeLocation(loc);
            }}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontWeight: 600,
              color: '#0f172a',
              cursor: 'pointer',
              fontSize: '12.5px'
            }}
          >
            {locations.map((loc) => (
              <option key={loc.name} value={loc.name}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        {/* Role Switcher Pill */}
        {user && (
          <div style={{
            display: 'flex',
            backgroundColor: '#f1f5f9',
            padding: '3px',
            borderRadius: '20px',
            border: '1px solid #e2e8f0'
          }}>
            <button
              onClick={() => onToggleRole('farmer')}
              style={{
                padding: '5px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: 700,
                border: 'none',
                backgroundColor: currentRole === 'farmer' ? '#047857' : 'transparent',
                color: currentRole === 'farmer' ? '#ffffff' : '#64748b',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Farmer
            </button>
            <button
              onClick={() => onToggleRole('provider')}
              style={{
                padding: '5px 12px',
                borderRadius: '16px',
                fontSize: '12px',
                fontWeight: 700,
                border: 'none',
                backgroundColor: currentRole === 'provider' ? '#047857' : 'transparent',
                color: currentRole === 'provider' ? '#ffffff' : '#64748b',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              Provider
            </button>
          </div>
        )}

        {/* Notifications Icon Button */}
        <button
          onClick={() => window.location.hash = '#/notifications'}
          style={{
            position: 'relative',
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '50%',
            width: '38px',
            height: '38px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#475569'
          }}
          title="Notifications"
        >
          <Bell size={18} />
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-2px',
              right: '-2px',
              backgroundColor: '#ef4444',
              color: 'white',
              fontSize: '10px',
              fontWeight: 800,
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #ffffff'
            }}>
              {unreadCount}
            </span>
          )}
        </button>

        {/* RIGHT SIDE: User Profile OR Sign In / Sign Up Buttons */}
        {user ? (
          <div
            onClick={() => window.location.hash = '#/profile'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: '#ecfdf5',
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid #a7f3d0',
              cursor: 'pointer'
            }}
          >
            <div style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: '#047857',
              color: 'white',
              fontWeight: 800,
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {user.name ? user.name.charAt(0) : 'U'}
            </div>
            <span style={{ fontSize: '13px', fontWeight: 700, color: '#047857' }}>
              {user.name?.split(' ')[0] || 'User'}
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              onClick={() => window.location.hash = '#/auth'}
              style={{
                padding: '8px 16px',
                borderRadius: '10px',
                backgroundColor: 'transparent',
                color: '#047857',
                border: '1.5px solid #047857',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => window.location.hash = '#/auth'}
              style={{
                padding: '8px 18px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '13.5px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.25)'
              }}
            >
              Sign Up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
