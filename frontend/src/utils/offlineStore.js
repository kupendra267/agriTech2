// Offline storage manager for PWA and offline-first AgriTech features

const STORAGE_KEYS = {
  OFFLINE_BOOKINGS: 'agritech_offline_bookings',
  CACHED_DISEASE_SCANS: 'agritech_cached_scans',
  CACHED_MARKET_PRICES: 'agritech_cached_market',
  CACHED_WEATHER: 'agritech_cached_weather',
  LANG: 'agritech_user_lang'
};

export const offlineStore = {
  // Save offline booking
  saveBooking: (bookingData) => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_BOOKINGS) || '[]');
      const newBooking = {
        ...bookingData,
        _id: 'offline_' + Date.now(),
        isOffline: true,
        createdAt: new Date().toISOString()
      };
      existing.unshift(newBooking);
      localStorage.setItem(STORAGE_KEYS.OFFLINE_BOOKINGS, JSON.stringify(existing));
      return newBooking;
    } catch (e) {
      console.error('Failed to save offline booking:', e);
      return null;
    }
  },

  // Get all offline queued bookings
  getOfflineBookings: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_BOOKINGS) || '[]');
    } catch (e) {
      return [];
    }
  },

  // Clear offline bookings after sync
  clearOfflineBookings: () => {
    localStorage.removeItem(STORAGE_KEYS.OFFLINE_BOOKINGS);
  },

  // Cache disease scan result
  cacheScan: (scanResult) => {
    try {
      const scans = JSON.parse(localStorage.getItem(STORAGE_KEYS.CACHED_DISEASE_SCANS) || '[]');
      scans.unshift({
        ...scanResult,
        timestamp: new Date().toISOString()
      });
      // keep top 20
      localStorage.setItem(STORAGE_KEYS.CACHED_DISEASE_SCANS, JSON.stringify(scans.slice(0, 20)));
    } catch (e) {
      console.warn('Scan cache error:', e);
    }
  },

  // Get cached disease scans
  getCachedScans: () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CACHED_DISEASE_SCANS) || '[]');
    } catch (e) {
      return [];
    }
  },

  // Get/Set Language Preference ('en' | 'te')
  getLanguage: () => {
    return localStorage.getItem(STORAGE_KEYS.LANG) || 'en';
  },

  setLanguage: (lang) => {
    localStorage.setItem(STORAGE_KEYS.LANG, lang);
  }
};
