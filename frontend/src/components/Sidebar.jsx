import React from 'react';
import {
  Sprout,
  Home,
  LayoutDashboard,
  Tractor,
  CalendarPlus,
  BookOpenCheck,
  CreditCard,
  BarChart3,
  Bell,
  User,
  LogOut,
  X,
  ShoppingBag
} from 'lucide-react';

export default function Sidebar({
  currentPath = '#/home',
  user = null,
  onLogout = () => {},
  unreadCount = 3,
  isOpen = true,
  onClose = () => {}
}) {
  const menuItems = [
    {
      id: 'home',
      label: 'Home',
      path: '#/home',
      icon: Home,
    },
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '#/dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'services',
      label: 'Services',
      path: '#/services',
      icon: Tractor,
    },
    {
      id: 'fertilizers',
      label: 'Buy Fertilizers 🏷️',
      path: '#/fertilizers',
      icon: ShoppingBag,
      badge: 'Low Rates',
    },
    {
      id: 'book-service',
      label: 'Book Service',
      path: '#/book-service',
      icon: CalendarPlus,
    },
    {
      id: 'bookings',
      label: 'Bookings',
      path: '#/bookings',
      icon: BookOpenCheck,
    },
    {
      id: 'payments',
      label: 'Payments',
      path: '#/payments',
      icon: CreditCard,
    },
    {
      id: 'analytics',
      label: 'Analytics',
      path: '#/analytics',
      icon: BarChart3,
    },
    {
      id: 'notifications',
      label: 'Notifications',
      path: '#/notifications',
      icon: Bell,
      badge: unreadCount > 0 ? unreadCount : null,
    },
    {
      id: 'profile',
      label: 'Profile',
      path: '#/profile',
      icon: User,
    },
  ];

  const handleNavigate = (path) => {
    window.location.hash = path;
    // On small screens, close menu on navigation
    if (window.innerWidth <= 1024 && onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile backdrop overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />

      <aside className={`sidebar-desktop ${isOpen ? 'open' : 'closed'}`}>
        {/* Top Section: Logo & Brand */}
        <div>
          <div style={{
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #1e293b'
          }}>
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
              onClick={() => handleNavigate('#/home')}
            >
              <div style={{
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: 'white',
                padding: '8px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 14px rgba(16, 185, 129, 0.4)'
              }}>
                <Sprout size={22} strokeWidth={2.5} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: '19px',
                  fontWeight: 900,
                  color: '#ffffff',
                  letterSpacing: '-0.5px'
                }}>
                  Agri<span style={{ color: '#10b981' }}>Tech AI</span>
                </span>
                <span style={{ fontSize: '9px', fontWeight: 800, color: '#64748b', letterSpacing: '0.5px' }}>
                  SMART FARMING PLATFORM
                </span>
              </div>
            </div>

            {/* Sidebar Hide/Close Toggle Button */}
            <button
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '8px',
                color: '#94a3b8',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px'
              }}
              title="Close / Collapse Sidebar"
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav style={{ padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ padding: '6px 12px', fontSize: '10.5px', fontWeight: 800, color: '#475569', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
              Main Navigation
            </div>

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPath === item.path ||
                (currentPath === '#/' && item.path === '#/home') ||
                (currentPath === '#/landing' && item.path === '#/home');

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.path)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '11px 16px',
                    borderRadius: '12px',
                    border: 'none',
                    backgroundColor: isActive ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                    color: isActive ? '#34d399' : '#94a3b8',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '14px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#1e293b';
                      e.currentTarget.style.color = '#f1f5f9';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#94a3b8';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Icon size={18} strokeWidth={isActive ? 2.5 : 2} color={isActive ? '#34d399' : '#94a3b8'} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span style={{
                      backgroundColor: item.id === 'fertilizers' ? '#10b981' : '#ef4444',
                      color: 'white',
                      fontSize: '10px',
                      fontWeight: 800,
                      padding: '2px 7px',
                      borderRadius: '10px',
                      lineHeight: 1
                    }}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: User Card & Logout */}
        <div style={{ padding: '16px 12px', borderTop: '1px solid #1e293b' }}>
          {user ? (
            <div style={{
              backgroundColor: '#1e293b',
              borderRadius: '14px',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: '#047857',
                  color: 'white',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  flexShrink: 0
                }}>
                  {user.name ? user.name.charAt(0) : 'F'}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#f8fafc', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
                    {user.name || 'Agri User'}
                  </span>
                  <span style={{ fontSize: '11px', color: '#10b981', fontWeight: 600, textTransform: 'capitalize' }}>
                    {user.roles?.[0] || 'Farmer'} Account
                  </span>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={onLogout}
                style={{
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  padding: '8px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
                title="Logout"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleNavigate('#/auth')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: 'white',
                border: 'none',
                fontWeight: 700,
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}
            >
              Sign In / Register
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
