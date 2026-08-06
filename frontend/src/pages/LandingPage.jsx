import React from 'react';
import { Sprout, ShieldCheck, HeartHandshake, Compass, Users } from 'lucide-react';

export default function LandingPage({ onExplore }) {
  return (
    <div style={{ backgroundColor: 'var(--bg-secondary)', minHeight: 'calc(100vh - 72px)' }}>
      {/* Hero Banner Section */}
      <section style={{
        background: 'linear-gradient(135deg, #FFFFFF 0%, #F4F6F0 100%)',
        padding: '80px 24px',
        borderBottom: '1px solid var(--border-color)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* SVG background decoration */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(46, 125, 50, 0.04)',
          zIndex: 0
        }} />

        <div className="container" style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '40px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1
        }}>
          <div>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'var(--primary-light)',
              color: 'var(--primary-dark)',
              padding: '6px 16px',
              borderRadius: 'var(--radius-full)',
              fontSize: '14px',
              fontWeight: 700,
              marginBottom: '20px'
            }}>
              <Sprout size={16} /> Empowering Indian Agriculture
            </span>
            <h1 style={{
              fontSize: '48px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              lineHeight: '1.2',
              letterSpacing: '-1px'
            }}>
              Find Reliable Machinery & Labor for Your Farm
            </h1>
            <p style={{
              fontSize: '18px',
              color: 'var(--text-secondary)',
              marginTop: '16px',
              maxWidth: '540px',
              lineHeight: '1.6'
            }}>
              AgriTech bridges the gap between farmers and equipment providers. Rent tractors, book planting labor groups, and resolve crop pest problems using Gemini AI.
            </p>

            <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
              <button
                onClick={onExplore}
                className="btn btn-primary"
                style={{ padding: '16px 36px', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                Explore Services <Compass size={20} />
              </button>
              <button
                onClick={() => window.location.hash = '/auth'}
                className="btn btn-secondary"
                style={{ padding: '16px 32px', fontSize: '16px' }}
              >
                Register as Provider
              </button>
            </div>
          </div>

          {/* Hero Image representation */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{
              width: '100%',
              maxWidth: '380px',
              height: '380px',
              borderRadius: 'var(--radius-lg)',
              backgroundColor: '#FFFFFF',
              border: '12px solid #FFFFFF',
              boxShadow: 'var(--shadow-xl)',
              overflow: 'hidden',
              transform: 'rotate(2deg)',
              transition: 'all 0.3s'
            }}>
              <img
                src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'><rect width='400' height='400' fill='%232E7D32'/><circle cx='200' cy='180' r='90' fill='%23FFF' opacity='0.15'/><text x='200' y='210' font-size='96' text-anchor='middle'>🌾</text><text x='200' y='320' font-size='24' font-family='Arial' font-weight='bold' fill='white' text-anchor='middle'>Empowering Farmers</text></svg>"
                alt="Farming"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section style={{ padding: '80px 24px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <h2 style={{ fontSize: '32px', fontWeight: 800 }}>Platform Offerings & Benefits</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto' }}>
              Designed to support the practical challenges faced by rural farmers and modern service providers.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
            {/* Feature 1 */}
            <div style={{
              backgroundColor: 'var(--bg-primary)',
              padding: '32px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <Compass size={28} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>Localized Marketplace</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Search and sort service listings near your fields using GeoJSON spatial distance filters. Save fuel and time.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{
              backgroundColor: 'var(--bg-primary)',
              padding: '32px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <ShieldCheck size={28} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>Secure Escrow Payments</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Book with confidence. Choose between cash payment on site or hold online funds safely in escrow until the work finishes.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{
              backgroundColor: 'var(--bg-primary)',
              padding: '32px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px'
              }}>
                <Sprout size={28} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>AI Crop Diagnostics</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>
                Upload photo uploads of diseased crops to our floating kisan bot powered by Google Gemini API. Get advice instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust banner */}
      <section style={{
        backgroundColor: 'var(--bg-tertiary)',
        padding: '60px 24px',
        textAlign: 'center',
        borderTop: '1px solid var(--border-color)'
      }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-dark)', fontWeight: 800, fontSize: '20px' }}>
            <HeartHandshake size={24} /> Trusted by 5,000+ Rural Farmers
          </div>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '15px' }}>
            Find tractor drivers, rice planters, sugarcane harvesters, drone operators, and more. Register today to offer your own tools and earn.
          </p>
          <button
            onClick={onExplore}
            className="btn btn-primary"
            style={{ marginTop: '12px', minHeight: '48px', padding: '12px 32px' }}
          >
            Explore Listings Feed
          </button>
        </div>
      </section>
    </div>
  );
}
