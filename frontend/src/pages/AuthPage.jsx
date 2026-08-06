import React, { useState } from 'react';
import { authAPI } from '../api/api';
import { User, Phone, Lock, Mail, Sprout, AlertCircle, ArrowRight, ShieldCheck, Tractor, Users, MapPin, Building2, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AuthPage({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    roles: ['farmer'],
    village: '',
    district: '',
    bankName: '',
    accountNumber: '',
    upiId: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleRoleToggle = (role) => {
    setFormData(prev => {
      const exists = prev.roles.includes(role);
      let updated;
      if (exists) {
        updated = prev.roles.filter(r => r !== role);
      } else {
        updated = [...prev.roles, role];
      }
      return { ...prev, roles: updated.length === 0 ? ['farmer'] : updated };
    });
  };

  const handleQuickDemoLogin = (role = 'farmer') => {
    const demoUser = {
      _id: role === 'farmer' ? 'demo_farmer_101' : 'demo_provider_202',
      name: role === 'farmer' ? 'Ramesh Reddy (Farmer)' : 'Sri Krishna Farm Machinery',
      email: role === 'farmer' ? 'ramesh.reddy@agritech.in' : 'srikrishna.machinery@agritech.in',
      phone: role === 'farmer' ? '9848011223' : '9848099887',
      roles: [role],
      village: 'Rampur',
      district: 'Warangal'
    };
    onAuthSuccess(demoUser, 'demo_token_xyz_123');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!formData.phone.trim()) {
      setLoading(false);
      return setError('Phone number is required.');
    }
    if (!formData.password.trim()) {
      setLoading(false);
      return setError('Password is required.');
    }
    if (!isLogin && !formData.name.trim()) {
      setLoading(false);
      return setError('Full name is required for registration.');
    }

    try {
      if (isLogin) {
        const data = await authAPI.login(formData.phone, formData.password);
        onAuthSuccess(data.user, data.token);
      } else {
        const payload = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
          roles: formData.roles,
          village: formData.village,
          district: formData.district,
          bankName: formData.bankName,
          accountNumber: formData.accountNumber,
          upiId: formData.upiId
        };
        const data = await authAPI.register(payload);
        onAuthSuccess(data.user, data.token);
      }
    } catch (err) {
      console.error('Auth request error:', err);
      const backendError = err.response?.data?.error || err.response?.data?.message;

      if (backendError) {
        setError(backendError);
      } else {
        // Fallback demo auth ONLY when backend server is un-reachable
        const fallbackUser = {
          _id: 'user_' + Date.now(),
          name: formData.name || 'Agri Platform User',
          email: formData.email || `${(formData.name || 'farmer').toLowerCase().replace(/\s+/g, '.')}@agritech.in`,
          phone: formData.phone,
          roles: formData.roles || ['farmer'],
          village: formData.village || 'Hyderabad',
          district: formData.district || 'Telangana'
        };
        onAuthSuccess(fallbackUser, 'demo_jwt_token');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #f0fdf4 0%, #e2e8f0 100%)',
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '480px',
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        border: '1px solid #cbd5e1',
        boxShadow: '0 20px 45px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden'
      }}>
        {/* Banner header */}
        <div style={{
          background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #064e3b 100%)',
          padding: '32px 24px',
          textAlign: 'center',
          color: 'white',
          position: 'relative'
        }}>
          <div style={{
            display: 'inline-flex',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            padding: '12px',
            borderRadius: '50%',
            marginBottom: '10px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}>
            <Sprout size={28} className="pulse-anim" />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: 800, margin: 0, color: 'white' }}>
            AgriTech AI Portal
          </h2>
          <p style={{ fontSize: '13.5px', color: '#a7f3d0', marginTop: '6px', margin: 0 }}>
            {isLogin ? 'Sign in to manage service bookings & Kisan AI' : 'Create a dual-role Farmer / Provider account'}
          </p>
        </div>

        {/* Tab selector */}
        <div style={{ display: 'flex', background: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '4px' }}>
          <button
            type="button"
            onClick={() => { setIsLogin(true); setError(null); }}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderRadius: '16px',
              backgroundColor: isLogin ? '#ffffff' : 'transparent',
              boxShadow: isLogin ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              fontWeight: 800,
              fontSize: '14.5px',
              cursor: 'pointer',
              color: isLogin ? '#047857' : '#64748b',
              transition: 'all 0.2s'
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setIsLogin(false); setError(null); }}
            style={{
              flex: 1,
              padding: '12px',
              border: 'none',
              borderRadius: '16px',
              backgroundColor: !isLogin ? '#ffffff' : 'transparent',
              boxShadow: !isLogin ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
              fontWeight: 800,
              fontSize: '14.5px',
              cursor: 'pointer',
              color: !isLogin ? '#047857' : '#64748b',
              transition: 'all 0.2s'
            }}
          >
            Create Account
          </button>
        </div>

        {/* Quick Demo Login Bar */}
        <div style={{ background: '#ecfdf5', padding: '10px 20px', borderBottom: '1px solid #a7f3d0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#047857', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={14} /> Instant Demo Access:
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('farmer')}
              style={{ background: '#ffffff', border: '1px solid #10b981', color: '#047857', fontSize: '0.75rem', fontWeight: 700, borderRadius: '12px', padding: '4px 10px', cursor: 'pointer' }}
            >
              as Farmer 🌾
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('provider')}
              style={{ background: '#047857', border: 'none', color: 'white', fontSize: '0.75rem', fontWeight: 700, borderRadius: '12px', padding: '4px 10px', cursor: 'pointer' }}
            >
              as Provider 🚜
            </button>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && (
            <div style={{
              backgroundColor: '#fef2f2',
              color: '#b91c1c',
              border: '1px solid #fecaca',
              padding: '12px 16px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '13.5px',
              fontWeight: 700
            }}>
              <AlertCircle size={18} color="#b91c1c" style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          {/* Full Name & Email for Registration */}
          {!isLogin && (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: '#94a3b8' }} />
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Reddy"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px 12px 44px',
                      borderRadius: '12px',
                      border: '1px solid #cbd5e1',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                    required={!isLogin}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
                  Email Address (Optional)
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: '#94a3b8' }} />
                  <input
                    type="email"
                    placeholder="e.g. ramesh.reddy@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '12px 14px 12px 44px',
                      borderRadius: '12px',
                      border: '1px solid #cbd5e1',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>
            </>
          )}

          {/* Phone Number */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              Mobile Phone Number *
            </label>
            <div style={{ position: 'relative' }}>
              <Phone size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: '#94a3b8' }} />
              <input
                type="tel"
                placeholder="e.g. 98480 11223"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 44px',
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  fontSize: '14px',
                  outline: 'none'
                }}
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#1e293b', marginBottom: '6px' }}>
              Password *
            </label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: '#94a3b8' }} />
              <input
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px 14px 12px 44px',
                  borderRadius: '12px',
                  border: '1px solid #cbd5e1',
                  fontSize: '14px',
                  outline: 'none'
                }}
                required
              />
            </div>
          </div>

          {/* Role Cards & Provider Details */}
          {!isLogin && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b', margin: 0 }}>
                Select Account Role(s):
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div
                  onClick={() => handleRoleToggle('farmer')}
                  style={{
                    border: formData.roles.includes('farmer') ? '2px solid #047857' : '1px solid #e2e8f0',
                    background: formData.roles.includes('farmer') ? '#ecfdf5' : '#f8fafc',
                    padding: '12px',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Users size={18} color="#047857" />
                    {formData.roles.includes('farmer') && <CheckCircle2 size={16} color="#047857" />}
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>Farmer</span>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Book Machinery & Labor</span>
                </div>

                <div
                  onClick={() => handleRoleToggle('provider')}
                  style={{
                    border: formData.roles.includes('provider') ? '2px solid #047857' : '1px solid #e2e8f0',
                    background: formData.roles.includes('provider') ? '#ecfdf5' : '#f8fafc',
                    padding: '12px',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Tractor size={18} color="#047857" />
                    {formData.roles.includes('provider') && <CheckCircle2 size={16} color="#047857" />}
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a' }}>Provider</span>
                  <span style={{ fontSize: '0.72rem', color: '#64748b' }}>Offer Tractors & Drones</span>
                </div>
              </div>

              {/* Location Fields */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569' }}>Village / Town</label>
                  <input
                    type="text"
                    placeholder="e.g. Rampur"
                    value={formData.village}
                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: 600, color: '#475569' }}>District</label>
                  <input
                    type="text"
                    placeholder="e.g. Warangal"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              </div>

              {/* Provider Bank Details */}
              {formData.roles.includes('provider') && (
                <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '14px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#047857', marginBottom: '8px' }}>
                    🏦 Provider Bank / UPI Details (Escrow Payouts)
                  </div>
                  <input
                    type="text"
                    placeholder="UPI ID (e.g. provider@upi)"
                    value={formData.upiId}
                    onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                    style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              borderRadius: '14px',
              background: '#047857',
              color: 'white',
              border: 'none',
              fontWeight: 800,
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 4px 14px rgba(4, 120, 87, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginTop: '8px'
            }}
          >
            {loading ? 'Processing Authentication...' : (
              <>
                {isLogin ? 'Sign In to Platform' : 'Create Farm Account'} <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
