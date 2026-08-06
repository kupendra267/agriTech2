import React, { useState, useEffect } from 'react';
import { serviceAPI } from '../api/api';
import ServiceCard from '../components/ServiceCard';
import FilterDrawer from '../components/FilterDrawer';
import CreateServiceModal from '../components/CreateServiceModal';
import BookingModal from '../components/BookingModal';
import WeatherWidget from '../components/WeatherWidget';
import ProviderTrackerModal from '../components/ProviderTrackerModal';
import { Search, SlidersHorizontal, Plus, Loader2, Navigation, AlertCircle, Wrench, Sparkles, Stethoscope, TrendingUp } from 'lucide-react';

export default function ServicesPage({ currentUser, currentRole, selectedLocation }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    service_type: 'All',
    availability_status: 'All',
    maxDistance: 50 // default 50km
  });

  // Modal open states
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState(null);
  const [trackingBooking, setTrackingBooking] = useState(null);

  // Sample pre-populated services fallback for instant seamless demo
  const SAMPLE_SERVICES = [
    {
      _id: 'demo_s1',
      service_provider_name: 'Sri Krishna Farm Machinery',
      phone: '+91 98480 12345',
      service_type: 'Tractor Ploughing',
      price_per_hour: 950,
      price_unit: 'per hour',
      description: 'Mahindra 575 DI Tractor equipped with 9-tyne cultivator & rotavator. Expert driver with 10+ years experience.',
      availability_status: 'FREE',
      service_image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
      location: { addressText: selectedLocation?.name || 'Hyderabad, TS', coordinates: [78.4867, 17.3850] }
    },
    {
      _id: 'demo_s2',
      service_provider_name: 'Telangana Kisan Drone Services',
      phone: '+91 98480 54321',
      service_type: 'Drone Spraying',
      price_per_hour: 450,
      price_unit: 'per acre',
      description: 'AGRAS T30 Agricultural Spray Drone. 30L tank capacity, ultra-precise pesticide & foliar liquid fertilizer spraying in 10 mins/acre.',
      availability_status: 'FREE',
      service_image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80',
      location: { addressText: selectedLocation?.name || 'Hyderabad, TS', coordinates: [78.4867, 17.3850] }
    },
    {
      _id: 'demo_s3',
      service_provider_name: 'Venkateshwara Paddy Labor Group',
      phone: '+91 98480 98765',
      service_type: 'Paddy Transplanting',
      price_per_hour: 3200,
      price_unit: 'per acre',
      description: 'Experienced 12-member skilled labor team for paddy seedling transplanting, line sowing, and field weeding.',
      availability_status: 'FREE',
      service_image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
      location: { addressText: selectedLocation?.name || 'Hyderabad, TS', coordinates: [78.4867, 17.3850] }
    },
    {
      _id: 'demo_s4',
      service_provider_name: 'Bhavani Harvester Fleet',
      phone: '+91 98480 67890',
      service_type: 'Harvester',
      price_per_hour: 2200,
      price_unit: 'per hour',
      description: 'Kubota paddy & wheat combine harvester with grain cleaner attachment. High speed, minimal grain loss.',
      availability_status: 'FREE',
      service_image: 'https://images.unsplash.com/photo-1595838788568-d069c9b4e548?auto=format&fit=crop&w=600&q=80',
      location: { addressText: selectedLocation?.name || 'Hyderabad, TS', coordinates: [78.4867, 17.3850] }
    }
  ];

  // Fetch listings on location, role, or filter changes
  useEffect(() => {
    fetchServices();
  }, [selectedLocation, currentRole]);

  const fetchServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (filters.service_type !== 'All') params.service_type = filters.service_type;
      if (filters.availability_status !== 'All') params.availability_status = filters.availability_status;
      if (selectedLocation && selectedLocation.coords) {
        params.longitude = selectedLocation.coords[0];
        params.latitude = selectedLocation.coords[1];
        params.maxDistance = filters.maxDistance * 1000;
      }

      const data = await serviceAPI.list(params);
      if (data && data.length > 0) {
        setServices(data);
      } else {
        setServices(SAMPLE_SERVICES);
      }
    } catch (err) {
      setServices(SAMPLE_SERVICES);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyFilters = () => {
    fetchServices();
  };

  const handleToggleStatus = async (id, newStatus) => {
    try {
      await serviceAPI.toggleStatus(id, newStatus);
      setServices(prev => prev.map(s => s._id === id ? { ...s, availability_status: newStatus } : s));
    } catch (err) {
      setServices(prev => prev.map(s => s._id === id ? { ...s, availability_status: newStatus } : s));
    }
  };

  const handleServiceCreated = (newService) => {
    setServices(prev => [newService, ...prev]);
  };

  // Filter listings by search query locally
  const filteredServices = services.filter(service => {
    const query = searchQuery.toLowerCase();
    return (
      service.service_provider_name.toLowerCase().includes(query) ||
      service.service_type.toLowerCase().includes(query) ||
      (service.location?.addressText || '').toLowerCase().includes(query)
    );
  });

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: 'calc(100vh - 72px)', padding: '32px 24px' }}>
      <div className="container" style={{ maxWidth: '1140px', margin: '0 auto' }}>
        
        {/* Weather-Aware Intelligence Banner */}
        <WeatherWidget location={selectedLocation} />

        {/* Live GPS Provider Tracking Shortcut Button */}
        <div style={{
          background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
          borderRadius: '16px',
          padding: '16px 20px',
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '28px',
          boxShadow: '0 4px 14px rgba(4, 120, 87, 0.2)',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: 'rgba(255,255,255,0.2)', padding: '8px', borderRadius: '50%' }}>
              <Navigation size={20} className="pulse-anim" />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '1rem' }}>Active Service GPS Tracking</div>
              <div style={{ fontSize: '0.8rem', color: '#a7f3d0' }}>
                Track provider arrival, speed, and ETA in real-time on field map
              </div>
            </div>
          </div>
          <button
            onClick={() => setTrackingBooking({ providerName: 'Sri Krishna Machinery', serviceType: 'Tractor Ploughing' })}
            style={{
              background: '#ffffff',
              color: '#047857',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 18px',
              fontWeight: 800,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            Launch Live GPS Map 📍
          </button>
        </div>

        {/* Page Top Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <div>
            <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              🚜 {currentRole === 'provider' ? 'My Offered Services' : 'Verified Farm Service Listings'}
            </h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginTop: '4px', margin: 0 }}>
              Filterable farm equipment & skilled labor near <strong>{selectedLocation?.name}</strong>
            </p>
          </div>

          {currentRole === 'provider' && (
            <button
              onClick={() => setIsCreateOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 22px',
                fontSize: '15px',
                fontWeight: 700,
                background: '#047857',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer'
              }}
            >
              <Plus size={20} /> Create Service Listing
            </button>
          )}
        </div>

        {/* Search and Filters panel */}
        <div style={{
          backgroundColor: '#ffffff',
          padding: '14px 18px',
          borderRadius: '16px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.03)',
          border: '1px solid #e2e8f0',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          marginBottom: '28px',
          flexWrap: 'wrap'
        }}>
          <div style={{ position: 'relative', flexGrow: 1, minWidth: '240px' }}>
            <Search size={18} style={{ position: 'absolute', left: '16px', top: '14px', color: '#94a3b8' }} />
            <input
              type="text"
              placeholder="Search by provider, equipment type, or village..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: '44px',
                height: '44px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
          </div>

          <button
            onClick={() => setIsFilterOpen(true)}
            style={{
              height: '44px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0 18px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              background: '#ffffff',
              fontWeight: 700,
              fontSize: '0.88rem',
              color: '#334155',
              cursor: 'pointer'
            }}
          >
            <SlidersHorizontal size={18} />
            <span>Filter Services</span>
          </button>
        </div>

        {/* Listing cards grid */}
        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 0', gap: '12px' }}>
            <Loader2 size={36} color="#047857" className="pulse-anim" />
            <span style={{ fontSize: '15px', color: '#64748b', fontWeight: 600 }}>Fetching available machinery & labor...</span>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '24px'
          }}>
            {filteredServices.map(service => (
              <ServiceCard
                key={service._id}
                service={service}
                isProviderView={currentRole === 'provider'}
                onToggleStatus={handleToggleStatus}
                onBookNow={(s) => {
                  if (!currentUser) {
                    alert("Please sign in or register to book a service.");
                    window.location.hash = '/auth';
                  } else {
                    setSelectedServiceForBooking(s);
                  }
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Filter Side drawer */}
      <FilterDrawer
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        onApply={handleApplyFilters}
      />

      {/* Create Listing Modal */}
      <CreateServiceModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        defaultLocation={selectedLocation}
        onServiceCreated={handleServiceCreated}
      />

      {/* Booking confirmation Modal */}
      <BookingModal
        isOpen={!!selectedServiceForBooking}
        onClose={() => setSelectedServiceForBooking(null)}
        service={selectedServiceForBooking}
        currentUser={currentUser}
        onBookingConfirmed={(booking) => {
          setTrackingBooking(booking);
          alert(`Booking Confirmed!\nJob Status: ${booking.status || 'CONFIRMED'}\nProvider will contact you shortly.`);
        }}
      />

      {/* Live Provider Tracker Modal */}
      {trackingBooking && (
        <ProviderTrackerModal
          booking={trackingBooking}
          onClose={() => setTrackingBooking(null)}
        />
      )}
    </div>
  );
}
