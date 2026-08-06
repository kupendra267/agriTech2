import React from 'react';
import { X, SlidersHorizontal, Check } from 'lucide-react';

export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  setFilters,
  onApply
}) {
  if (!isOpen) return null;

  const serviceTypes = ['All', 'Ploughing', 'Transplanting', 'Weeding', 'Harvesting', 'Spraying', 'Other'];
  const availabilityOptions = [
    { label: 'All Listings', value: 'All' },
    { label: '🟢 Available (FREE)', value: 'FREE' },
    { label: '🔴 Busy (BUSY)', value: 'BUSY' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(31, 41, 55, 0.4)',
      backdropFilter: 'blur(3px)',
      zIndex: 200,
      display: 'flex',
      justifyContent: 'flex-start'
    }}>
      {/* Side Panel */}
      <div style={{
        width: '100%',
        maxWidth: '360px',
        backgroundColor: 'var(--bg-primary)',
        height: '100vh',
        boxShadow: 'var(--shadow-xl)',
        display: 'flex',
        flexDirection: 'column',
        animation: 'slideIn 0.25s ease-out forwards'
      }}>
        {/* Style injection for side panel animation */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes slideIn {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
          }
        `}} />

        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SlidersHorizontal size={20} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Search Filters</h3>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-secondary)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Filter Content */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto', flexGrow: 1 }}>
          {/* Service Category */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>
              🚜 Service Category
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {serviceTypes.map((type) => (
                <div
                  key={type}
                  onClick={() => setFilters({ ...filters, service_type: type })}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${filters.service_type === type ? 'var(--primary)' : 'var(--border-color)'}`,
                    backgroundColor: filters.service_type === type ? 'var(--primary-light)' : 'transparent',
                    cursor: 'pointer',
                    fontWeight: filters.service_type === type ? 700 : 500,
                    fontSize: '14px',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <span>{type === 'All' ? '📂 All Services' : type}</span>
                  {filters.service_type === type && <Check size={16} style={{ color: 'var(--primary)' }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>
              🟢 Availability Status
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {availabilityOptions.map((opt) => (
                <div
                  key={opt.value}
                  onClick={() => setFilters({ ...filters, availability_status: opt.value })}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${filters.availability_status === opt.value ? 'var(--primary)' : 'var(--border-color)'}`,
                    backgroundColor: filters.availability_status === opt.value ? 'var(--primary-light)' : 'transparent',
                    cursor: 'pointer',
                    fontWeight: filters.availability_status === opt.value ? 700 : 500,
                    fontSize: '14px',
                    transition: 'all var(--transition-fast)'
                  }}
                >
                  <span>{opt.label}</span>
                  {filters.availability_status === opt.value && <Check size={16} style={{ color: 'var(--primary)' }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Distance slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                📍 Maximum Distance
              </h4>
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--primary)' }}>
                {filters.maxDistance ? `${filters.maxDistance} km` : '50 km'}
              </span>
            </div>
            <input
              type="range"
              min="5"
              max="150"
              step="5"
              value={filters.maxDistance || 50}
              onChange={(e) => setFilters({ ...filters, maxDistance: parseInt(e.target.value) })}
              style={{
                width: '100%',
                height: '6px',
                borderRadius: '3px',
                accentColor: 'var(--primary)',
                cursor: 'pointer'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>5 km</span>
              <span>150 km</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          gap: '12px',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <button
            onClick={() => {
              setFilters({ service_type: 'All', availability_status: 'All', maxDistance: 50 });
            }}
            className="btn btn-outline"
            style={{ flex: 1, minHeight: '44px', padding: '8px' }}
          >
            Reset
          </button>
          <button
            onClick={() => {
              onApply();
              onClose();
            }}
            className="btn btn-primary"
            style={{ flex: 2, minHeight: '44px', padding: '8px' }}
          >
            Apply Filters
          </button>
        </div>
      </div>
      
      {/* Click outside target */}
      <div style={{ flexGrow: 1, height: '100%' }} onClick={onClose} />
    </div>
  );
}
