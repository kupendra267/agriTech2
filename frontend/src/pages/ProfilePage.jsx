import React, { useState, useEffect } from 'react';
import { User, Phone, Mail, MapPin, ShieldCheck, Check, Save } from 'lucide-react';

export default function ProfilePage({ user, currentRole, onToggleRole, onUpdateUser }) {
  const [profileData, setProfileData] = useState({
    name: user?.name || 'Ramesh Reddy (Farmer)',
    email: user?.email || (user?.name ? `${user.name.toLowerCase().replace(/\s+/g, '.')}@agritech.in` : 'ramesh.farmer@agritech.in'),
    phone: user?.phone || '+91 98480 11223',
    landSizeAcres: user?.landSizeAcres || 5,
    primaryCrop: user?.primaryCrop || 'Paddy & Cotton',
    village: user?.village || 'Hyderabad / Warangal, Telangana'
  });

  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || 'Ramesh Reddy (Farmer)',
        email: user.email || `${(user.name || 'farmer').toLowerCase().replace(/\s+/g, '.')}@agritech.in`,
        phone: user.phone || '+91 98480 11223',
        landSizeAcres: user.landSizeAcres || 5,
        primaryCrop: user.primaryCrop || 'Paddy & Cotton',
        village: user.village || 'Hyderabad / Warangal, Telangana'
      });
    }
  }, [user]);

  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateUser) {
      onUpdateUser({
        ...user,
        name: profileData.name,
        email: profileData.email,
        phone: profileData.phone,
        landSizeAcres: profileData.landSizeAcres,
        primaryCrop: profileData.primaryCrop,
        village: profileData.village
      });
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 100%)',
        borderRadius: '20px',
        padding: '28px',
        color: 'white',
        marginBottom: '28px',
        boxShadow: '0 8px 24px rgba(4, 120, 87, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: '#ffffff',
            color: '#047857',
            fontWeight: 900,
            fontSize: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            {profileData.name.charAt(0)}
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.6rem', fontWeight: 800, color: 'white' }}>
              {profileData.name}
            </h1>
            <div style={{ fontSize: '13px', color: '#a7f3d0', marginTop: '2px' }}>
              Verified AgriTech Account • {currentRole.toUpperCase()} ROLE
            </div>
            <div style={{ fontSize: '12px', color: '#ffffff', opacity: 0.9, marginTop: '2px' }}>
              📧 {profileData.email}
            </div>
          </div>
        </div>

        {/* Role Toggle Button */}
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.15)',
          padding: '4px',
          borderRadius: '16px',
          display: 'flex',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <button
            onClick={() => onToggleRole('farmer')}
            style={{
              padding: '6px 14px',
              borderRadius: '12px',
              border: 'none',
              fontWeight: 800,
              fontSize: '12.5px',
              cursor: 'pointer',
              backgroundColor: currentRole === 'farmer' ? '#ffffff' : 'transparent',
              color: currentRole === 'farmer' ? '#047857' : '#ffffff'
            }}
          >
            Farmer Mode
          </button>
          <button
            onClick={() => onToggleRole('provider')}
            style={{
              padding: '6px 14px',
              borderRadius: '12px',
              border: 'none',
              fontWeight: 800,
              fontSize: '12.5px',
              cursor: 'pointer',
              backgroundColor: currentRole === 'provider' ? '#ffffff' : 'transparent',
              color: currentRole === 'provider' ? '#047857' : '#ffffff'
            }}
          >
            Provider Mode
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '28px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          Personal Details & Farm Profile
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
              Full Name
            </label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
              Phone Number
            </label>
            <input
              type="text"
              value={profileData.phone}
              onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
              Email Address *
            </label>
            <input
              type="email"
              value={profileData.email}
              onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none',
                fontWeight: 600,
                color: '#047857'
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
              Landholding Size (Acres)
            </label>
            <input
              type="number"
              value={profileData.landSizeAcres}
              onChange={(e) => setProfileData({ ...profileData, landSizeAcres: parseInt(e.target.value) || 1 })}
              style={{
                width: '100%',
                padding: '11px 14px',
                borderRadius: '12px',
                border: '1px solid #cbd5e1',
                fontSize: '14px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0f172a', marginBottom: '6px' }}>
            Primary Village / Region
          </label>
          <input
            type="text"
            value={profileData.village}
            onChange={(e) => setProfileData({ ...profileData, village: e.target.value })}
            style={{
              width: '100%',
              padding: '11px 14px',
              borderRadius: '12px',
              border: '1px solid #cbd5e1',
              fontSize: '14px',
              outline: 'none'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
          {saved ? (
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#047857', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Check size={18} /> Profile & Email saved successfully!
            </span>
          ) : <span />}

          <button
            type="submit"
            style={{
              backgroundColor: '#047857',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '12px 24px',
              fontWeight: 800,
              fontSize: '14px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <Save size={16} /> Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
}
