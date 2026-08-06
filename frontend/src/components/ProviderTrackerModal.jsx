import React, { useState, useEffect } from 'react';
import { X, Navigation, Phone, MessageSquare, ShieldCheck, CheckCircle2, Clock, MapPin, AlertCircle, Sparkles, ChevronRight, Key } from 'lucide-react';

export default function ProviderTrackerModal({ booking, onClose }) {
  const [distanceKm, setDistanceKm] = useState(2.8);
  const [etaMins, setEtaMins] = useState(8);
  const [speedKmh, setSpeedKmh] = useState(28);
  const [statusStage, setStatusStage] = useState('DISPATCHED'); // 'CONFIRMED' | 'DISPATCHED' | 'ARRIVED' | 'IN_PROGRESS' | 'COMPLETED'
  const [otpCode] = useState('4829');
  const [showOtp, setShowOtp] = useState(false);

  // Animate Zomato-style live tracking movement towards field
  useEffect(() => {
    const interval = setInterval(() => {
      setDistanceKm((prev) => {
        if (prev <= 0.1) {
          setStatusStage('ARRIVED');
          setEtaMins(0);
          setSpeedKmh(0);
          return 0;
        }
        const nextDist = parseFloat((prev - 0.15).toFixed(2));
        setEtaMins(Math.max(1, Math.ceil(nextDist * 3)));
        setSpeedKmh(Math.floor(22 + Math.random() * 8));
        return nextDist;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const providerName = booking?.provider_name || booking?.providerName || 'Sri Krishna Farm Machinery';
  const driverName = 'Ramesh Kumar (Operator)';
  const serviceType = booking?.service_type || booking?.serviceType || 'Tractor Ploughing & Tillage';
  const providerPhone = booking?.phone || '+91 98480 12345';
  const vehicleNumber = 'TS 03 FA 4829';

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1100,
      padding: '16px',
      animation: 'fadeIn 0.25s ease-out'
    }}>
      <div style={{
        background: '#ffffff',
        width: '100%',
        maxWidth: '780px',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '92vh'
      }}>
        {/* Zomato-Style Live Map Header */}
        <div style={{
          position: 'relative',
          height: '300px',
          backgroundColor: '#0f172a',
          backgroundImage: 'radial-gradient(#1e293b 2px, transparent 2px)',
          backgroundSize: '24px 24px',
          overflow: 'hidden'
        }}>
          {/* SVG Vector Map with Roads, Fields, and Pulsing Route */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            {/* Field Grid Areas */}
            <rect x="480" y="40" width="220" height="180" rx="16" fill="rgba(16, 185, 129, 0.08)" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="2" strokeDasharray="4 4" />
            <text x="590" y="130" textAnchor="middle" fill="#34d399" fontSize="13" fontWeight="800">PADDY FIELD (YOUR LAND)</text>

            {/* Road Paths */}
            <path d="M 60 250 Q 220 180 420 150 T 600 110" stroke="#334155" strokeWidth="32" fill="none" strokeLinecap="round" />
            <path d="M 60 250 Q 220 180 420 150 T 600 110" stroke="#1e293b" strokeWidth="24" fill="none" strokeLinecap="round" />
            <path d="M 60 250 Q 220 180 420 150 T 600 110" stroke="#10b981" strokeWidth="5" strokeDasharray="10 8" fill="none" />

            {/* Target Destination Marker */}
            <g transform="translate(600, 110)">
              <circle r="32" fill="rgba(16, 185, 129, 0.25)" className="pulse-anim" />
              <circle r="16" fill="#10b981" />
              <circle r="6" fill="#ffffff" />
            </g>
          </svg>

          {/* Animated Provider Vehicle & Driver Card moving on route */}
          <div style={{
            position: 'absolute',
            left: `${Math.min(75, 12 + (2.8 - distanceKm) * 22)}%`,
            top: `${Math.min(72, 70 - (2.8 - distanceKm) * 15)}%`,
            transform: 'translate(-50%, -50%)',
            transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 10
          }}>
            <div style={{
              backgroundColor: '#047857',
              color: '#ffffff',
              fontSize: '11px',
              fontWeight: 800,
              padding: '4px 10px',
              borderRadius: '12px',
              boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
              whiteSpace: 'nowrap',
              marginBottom: '6px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>🚜 {vehicleNumber}</span>
              <span style={{ color: '#a7f3d0' }}>({speedKmh} km/h)</span>
            </div>

            <div style={{
              backgroundColor: '#10b981',
              color: 'white',
              padding: '12px',
              borderRadius: '50%',
              boxShadow: '0 0 0 8px rgba(16, 185, 129, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Navigation size={22} style={{ transform: 'rotate(45deg)' }} />
            </div>
          </div>

          {/* Top Bar Overlay inside Map */}
          <div style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 20
          }}>
            <div style={{
              backgroundColor: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(8px)',
              padding: '8px 16px',
              borderRadius: '20px',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} className="pulse-anim" />
              <span style={{ fontSize: '13px', fontWeight: 800 }}>LIVE GPS TELEMETRY</span>
            </div>

            <button
              onClick={onClose}
              style={{
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'white',
                padding: '8px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Zomato-Style ETA Floating Banner */}
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            right: '16px',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            padding: '16px 20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 20
          }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                ESTIMATED ARRIVAL TIME
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#047857', marginTop: '2px', lineHeight: 1.1 }}>
                {statusStage === 'ARRIVED' ? '📍 Arrived at Your Field!' : `${etaMins} mins away (${distanceKm} km)`}
              </div>
              <div style={{ fontSize: '12px', color: '#059669', fontWeight: 700, marginTop: '2px' }}>
                {statusStage === 'ARRIVED' ? 'Provider is ready to start service' : 'Machinery en-route on district road'}
              </div>
            </div>

            <button
              onClick={() => setShowOtp(!showOtp)}
              style={{
                backgroundColor: '#ecfdf5',
                border: '1.5px solid #a7f3d0',
                color: '#047857',
                padding: '8px 14px',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '12.5px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <Key size={16} /> {showOtp ? `OTP: ${otpCode}` : 'Show Start OTP'}
            </button>
          </div>
        </div>

        {/* Zomato-Style Provider Profile & Status Steps */}
        <div style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Driver & Equipment Card */}
          <div style={{
            backgroundColor: '#f8fafc',
            borderRadius: '18px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
              }}>
                {providerName.charAt(0)}
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 800, color: '#0f172a' }}>
                  {providerName}
                </h4>
                <div style={{ fontSize: '13px', color: '#475569', fontWeight: 600, marginTop: '2px' }}>
                  Driver: <strong>{driverName}</strong> • {vehicleNumber}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '12px', color: '#047857', fontWeight: 700 }}>
                  <span>⭐ 4.9 (142 Jobs)</span>
                  <span>•</span>
                  <span>🛡️ Verified Escrow Provider</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href={`tel:${providerPhone}`}
                style={{
                  backgroundColor: '#047857',
                  color: 'white',
                  padding: '10px 18px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: 800,
                  fontSize: '13.5px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 4px 12px rgba(4, 120, 87, 0.25)'
                }}
              >
                <Phone size={16} /> Call Driver
              </a>
            </div>
          </div>

          {/* Live Order Status Stepper */}
          <div>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '12px' }}>
              LIVE DISPATCH PROGRESS
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '8px',
              position: 'relative'
            }}>
              {/* Step 1 */}
              <div style={{
                backgroundColor: '#ecfdf5',
                border: '1.5px solid #a7f3d0',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'center'
              }}>
                <CheckCircle2 size={20} color="#047857" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#047857' }}>1. Confirmed</div>
                <div style={{ fontSize: '10.5px', color: '#059669' }}>Job Reserved</div>
              </div>

              {/* Step 2 */}
              <div style={{
                backgroundColor: statusStage === 'DISPATCHED' || statusStage === 'ARRIVED' ? '#ecfdf5' : '#ffffff',
                border: statusStage === 'DISPATCHED' || statusStage === 'ARRIVED' ? '1.5px solid #a7f3d0' : '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'center'
              }}>
                <Navigation size={20} color={statusStage === 'DISPATCHED' || statusStage === 'ARRIVED' ? '#047857' : '#94a3b8'} style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '12px', fontWeight: 800, color: statusStage === 'DISPATCHED' || statusStage === 'ARRIVED' ? '#047857' : '#64748b' }}>
                  2. Dispatched
                </div>
                <div style={{ fontSize: '10.5px', color: '#64748b' }}>On the way</div>
              </div>

              {/* Step 3 */}
              <div style={{
                backgroundColor: statusStage === 'ARRIVED' ? '#ecfdf5' : '#ffffff',
                border: statusStage === 'ARRIVED' ? '1.5px solid #a7f3d0' : '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'center'
              }}>
                <MapPin size={20} color={statusStage === 'ARRIVED' ? '#047857' : '#94a3b8'} style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '12px', fontWeight: 800, color: statusStage === 'ARRIVED' ? '#047857' : '#64748b' }}>
                  3. Arrived
                </div>
                <div style={{ fontSize: '10.5px', color: '#64748b' }}>At your land</div>
              </div>

              {/* Step 4 */}
              <div style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '14px',
                padding: '12px',
                textAlign: 'center'
              }}>
                <Clock size={20} color="#94a3b8" style={{ margin: '0 auto 4px' }} />
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#64748b' }}>
                  4. Completed
                </div>
                <div style={{ fontSize: '10.5px', color: '#64748b' }}>Escrow Release</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
