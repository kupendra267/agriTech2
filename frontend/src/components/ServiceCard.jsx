import React from 'react';
import { Star, MapPin, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function ServiceCard({ service, onBookNow, isProviderView = false, onToggleStatus }) {
  const isFree = service.availability_status === 'FREE';

  return (
    <div
      className="card card-hover"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
        overflow: 'hidden'
      }}
    >
      {/* Service Image Section */}
      <div style={{ position: 'relative', width: '100%', height: '210px', overflow: 'hidden' }}>
        <img
          src={service.service_image}
          alt={service.service_type}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80';
          }}
        />
        
        {/* Availability Badge */}
        <div style={{ position: 'absolute', top: '12px', right: '12px', zIndex: 1 }}>
          <span style={{
            fontSize: '12px',
            boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            backgroundColor: isFree ? '#ecfdf5' : '#fff7ed',
            color: isFree ? '#047857' : '#c2410c',
            border: `1px solid ${isFree ? '#a7f3d0' : '#ffedd5'}`,
            padding: '5px 12px',
            borderRadius: '20px',
            fontWeight: 800
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: isFree ? '#10b981' : '#f97316',
              display: 'inline-block'
            }} />
            {isFree ? 'Available Now' : 'Currently Busy'}
          </span>
        </div>

        {/* Escrow Protection Badge Overlay */}
        <div style={{ position: 'absolute', bottom: '12px', left: '12px', zIndex: 1 }}>
          <span style={{
            fontSize: '11px',
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(6px)',
            color: '#34d399',
            padding: '4px 10px',
            borderRadius: '12px',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <ShieldCheck size={13} /> Escrow Protected
          </span>
        </div>
      </div>

      {/* Details Section */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{
            fontSize: '12px',
            fontWeight: 800,
            color: '#047857',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            background: '#f0fdf4',
            padding: '3px 10px',
            borderRadius: '12px',
            border: '1px solid #bbf7d0'
          }}>
            {service.service_type}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Star size={15} fill="#f59e0b" stroke="#f59e0b" />
            <span style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>{service.rating?.toFixed(1) || '4.9'}</span>
            <span style={{ fontSize: '12px', color: '#64748b' }}>(142 jobs)</span>
          </div>
        </div>

        <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
          {service.service_provider_name}
        </h3>

        {service.description && (
          <p style={{
            fontSize: '13.5px',
            color: '#475569',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '40px',
            lineHeight: '20px',
            margin: 0
          }}>
            {service.description}
          </p>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', fontSize: '13px' }}>
          <MapPin size={15} color="#047857" />
          <span>{service.location?.addressText || 'Local Region'}</span>
        </div>

        {/* Pricing & CTA Button */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 'auto',
          paddingTop: '16px',
          borderTop: '1px solid #f1f5f9'
        }}>
          <div>
            <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, display: 'block' }}>Rate</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: 900, color: '#047857' }}>₹{service.price_per_hour}</span>
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>/{service.price_unit || 'hr'}</span>
            </div>
          </div>

          {isProviderView ? (
            <button
              onClick={() => onToggleStatus(service._id, isFree ? 'BUSY' : 'FREE')}
              style={{
                padding: '8px 16px',
                fontSize: '13.5px',
                fontWeight: 700,
                borderRadius: '12px',
                border: 'none',
                background: isFree ? '#fef3c7' : '#d1fae5',
                color: isFree ? '#92400e' : '#065f46',
                cursor: 'pointer'
              }}
            >
              Set {isFree ? 'Busy' : 'Free'}
            </button>
          ) : (
            <button
              onClick={() => onBookNow(service)}
              style={{
                padding: '10px 20px',
                fontSize: '0.92rem',
                fontWeight: 800,
                borderRadius: '14px',
                border: 'none',
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 14px rgba(4, 120, 87, 0.35)',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(4, 120, 87, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 14px rgba(4, 120, 87, 0.35)';
              }}
            >
              Book Now <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}