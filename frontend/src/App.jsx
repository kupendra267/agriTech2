import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import ServicesPage from './pages/ServicesPage';
import BookServicePage from './pages/BookServicePage';
import BookingsPage from './pages/BookingsPage';
import PaymentsPage from './pages/PaymentsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import CropDoctorPage from './pages/CropDoctorPage';
import MarketPricesPage from './pages/MarketPricesPage';
import FertilizerPage from './pages/FertilizerPage';
import ChatbotDrawer from './components/ChatbotDrawer';
import SmsModal from './components/SmsModal';
import { offlineStore } from './utils/offlineStore';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState('farmer');
  const [selectedLocation, setSelectedLocation] = useState({
    name: 'Hyderabad, Telangana',
    coords: [78.4867, 17.3850],
  });

  const getNormalizedPath = (hash) => {
    if (!hash) return '#/home';
    let clean = hash.trim();
    if (!clean.startsWith('#')) clean = '#' + clean;
    if (clean === '#' || clean === '#/') return '#/home';
    return clean;
  };

  const [currentPath, setCurrentPath] = useState(getNormalizedPath(window.location.hash));
  const [lang, setLang] = useState(offlineStore.getLanguage() || 'en');
  // Open by default on desktop (> 1024px), closed by default on mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
  const [isSmsModalOpen, setIsSmsModalOpen] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(3);
  const [userBookings, setUserBookings] = useState([]);

  useEffect(() => {
    const handleHashChange = () => {
      const path = getNormalizedPath(window.location.hash);
      setCurrentPath(path);
      window.scrollTo(0, 0);
    };

    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('resize', handleResize);

    // Load stored user session
    const storedUser = localStorage.getItem('agritech_user');
    const storedToken = localStorage.getItem('agritech_token');
    if (storedUser && storedToken) {
      try {
        const parsed = JSON.parse(storedUser);
        setCurrentUser(parsed);
        if (parsed.roles && parsed.roles.length > 0) {
          setCurrentRole(parsed.roles[0]);
        }
      } catch (e) {
        localStorage.clear();
      }
    } else {
      // Default demo user so all features are accessible out-of-the-box
      setCurrentUser({
        _id: 'demo_farmer_101',
        name: 'Ramesh Reddy (Farmer)',
        email: 'ramesh.farmer@agritech.in',
        phone: '+91 98480 11223',
        roles: ['farmer']
      });
    }

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleAuthSuccess = (user, token) => {
    setCurrentUser(user);
    localStorage.setItem('agritech_user', JSON.stringify(user));
    localStorage.setItem('agritech_token', token);
    
    if (user.roles && user.roles.length > 0) {
      setCurrentRole(user.roles[0]);
    }
    window.location.hash = '#/dashboard';
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.clear();
    window.location.hash = '#/auth';
  };

  const handleToggleRole = (role) => {
    setCurrentRole(role);
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('agritech_user', JSON.stringify(updatedUser));
  };

  const handleChangeLocation = (location) => {
    setSelectedLocation(location);
  };

  const handleBookingCreated = (newBooking) => {
    setUserBookings(prev => [newBooking, ...prev]);
  };

  // Hash Router mapping for all requested sidebar pages
  const renderContent = () => {
    switch (currentPath) {
      case '#/auth':
        return <AuthPage onAuthSuccess={handleAuthSuccess} />;

      case '#/dashboard':
        return (
          <DashboardPage
            user={currentUser}
            currentRole={currentRole}
            selectedLocation={selectedLocation}
            onChangeLocation={handleChangeLocation}
            bookings={userBookings}
          />
        );

      case '#/services':
        return (
          <ServicesPage
            currentUser={currentUser}
            currentRole={currentRole}
            selectedLocation={selectedLocation}
            onChangeLocation={handleChangeLocation}
          />
        );

      case '#/fertilizers':
        return <FertilizerPage />;

      case '#/book-service':
        return (
          <BookServicePage
            currentUser={currentUser}
            selectedLocation={selectedLocation}
            onBookingCreated={handleBookingCreated}
          />
        );

      case '#/bookings':
        return (
          <BookingsPage
            selectedLocation={selectedLocation}
          />
        );

      case '#/payments':
        return (
          <PaymentsPage
            user={currentUser}
            currentRole={currentRole}
          />
        );

      case '#/analytics':
        return <AnalyticsPage />;

      case '#/notifications':
        return <NotificationsPage />;

      case '#/profile':
        return (
          <ProfilePage
            user={currentUser}
            currentRole={currentRole}
            onToggleRole={handleToggleRole}
            onUpdateUser={handleUpdateUser}
          />
        );

      case '#/disease-doctor':
        return <CropDoctorPage lang={lang} />;

      case '#/market-prices':
        return <MarketPricesPage lang={lang} />;

      case '#/home':
      case '#/landing':
      case '#/':
      default:
        return (
          <LandingPage
            onExplore={() => {
              window.location.hash = '#/services';
            }}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        currentPath={currentPath}
        user={currentUser}
        onLogout={handleLogout}
        unreadCount={unreadNotificationsCount}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* 2. Main Content Area */}
      <div className="app-main-wrapper">
        <Header
          user={currentUser}
          onLogout={handleLogout}
          onToggleRole={handleToggleRole}
          currentRole={currentRole}
          selectedLocation={selectedLocation}
          onChangeLocation={handleChangeLocation}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onOpenSms={() => setIsSmsModalOpen(true)}
          unreadCount={unreadNotificationsCount}
        />

        <main className="page-container" style={{ flexGrow: 1 }}>
          {renderContent()}
        </main>
      </div>

      {/* 3. Kisan AI Chatbot Drawer */}
      <ChatbotDrawer />

      {/* 4. Real-Time SMS Gateway Modal */}
      <SmsModal
        isOpen={isSmsModalOpen}
        onClose={() => setIsSmsModalOpen(false)}
        defaultPhone={currentUser?.phone || '+91 98480 11223'}
      />
    </div>
  );
}
