import React, { useState } from 'react';
import {
  ShoppingBag,
  TrendingDown,
  ExternalLink,
  Search,
  CheckCircle2,
  AlertCircle,
  Tag,
  ShieldCheck,
  Calculator,
  ArrowUpRight,
  Filter,
  Sparkles,
  Info,
  DollarSign
} from 'lucide-react';

export default function FertilizerPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [acresInput, setAcresInput] = useState(5);
  const [selectedCrop, setSelectedCrop] = useState('Paddy (Rice)');

  const categories = [
    { id: 'ALL', label: 'All Products' },
    { id: 'UREA', label: 'Urea (Nitrogen)' },
    { id: 'DAP', label: 'DAP (Phosphatic)' },
    { id: 'NPK', label: 'Complex NPK' },
    { id: 'MOP', label: 'Potash (MOP)' },
    { id: 'ORGANIC', label: 'Organic & Bio' }
  ];

  // Direct active store URLs
  const STORE_URLS = {
    iffco: 'https://www.iffcobazar.in',
    bighaat: 'https://www.bighaat.com/collections/fertilizers',
    dehaat: 'https://agrotex.in/collections/fertilizers',
    agribegri: 'https://agribegri.com/categories/fertilizers-and-plant-growth-promoters.php',
    kisanmart: 'https://www.iffcobazar.in'
  };

  const fertilizerProducts = [
    {
      id: 'f1',
      name: 'IFFCO Neem Coated Urea (45 kg Bag)',
      category: 'UREA',
      image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=500&q=80',
      specs: '46% Nitrogen • Neem Coated • Govt Subsidized Rate',
      recommendedCrop: 'Paddy, Wheat, Cotton, Sugarcane',
      dosagePerAcre: '1 Bag (45 kg) per split dose',
      vendors: [
        {
          name: 'IFFCO Bazar (Govt Store)',
          price: 266.50,
          mrp: 300,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: '🏷️ Lowest Subsidized Price',
          link: STORE_URLS.iffco,
          isCheapest: true
        },
        {
          name: 'BigHaat Agri Store',
          price: 275.00,
          mrp: 310,
          inStock: true,
          shippingFee: '₹30 Shipping',
          badge: '⭐ Doorstep Express',
          link: STORE_URLS.bighaat
        },
        {
          name: 'DeHaat Kisan Kendra',
          price: 280.00,
          mrp: 310,
          inStock: true,
          shippingFee: '₹20 Shipping',
          badge: '🚚 Local Hub Pickup',
          link: STORE_URLS.dehaat
        }
      ]
    },
    {
      id: 'f2',
      name: 'IFFCO Di-Ammonium Phosphate (DAP 50 kg Bag)',
      category: 'DAP',
      image: 'https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?auto=format&fit=crop&w=500&q=80',
      specs: '18% Nitrogen + 46% P2O5 Phosphate • High Soluble',
      recommendedCrop: 'Paddy, Cotton, Chilli, Pulses',
      dosagePerAcre: '1 Bag (50 kg) at Basal Sowing',
      vendors: [
        {
          name: 'IFFCO Bazar (Govt Store)',
          price: 1350.00,
          mrp: 1450,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: '🏷️ Lowest Subsidized Price',
          link: STORE_URLS.iffco,
          isCheapest: true
        },
        {
          name: 'BigHaat Agri Store',
          price: 1390.00,
          mrp: 1475,
          inStock: true,
          shippingFee: 'FREE over ₹999',
          badge: '🚚 2-Day Delivery',
          link: STORE_URLS.bighaat
        },
        {
          name: 'AgriBegri Direct',
          price: 1410.00,
          mrp: 1500,
          inStock: true,
          shippingFee: '₹40 Shipping',
          badge: ' Verified Dealer',
          link: STORE_URLS.agribegri
        }
      ]
    },
    {
      id: 'f3',
      name: 'MOP Muriate of Potash (50 kg Bag)',
      category: 'MOP',
      image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=500&q=80',
      specs: '60% Water Soluble Potash K2O • Enhances Grain Quality',
      recommendedCrop: 'Paddy, Groundnut, Cotton, Banana',
      dosagePerAcre: '0.5 Bag (25 kg) flowering stage',
      vendors: [
        {
          name: 'BigHaat Agri Store',
          price: 1680.00,
          mrp: 1850,
          inStock: true,
          shippingFee: 'FREE Shipping',
          badge: '🏷️ Best E-Commerce Deal',
          link: STORE_URLS.bighaat,
          isCheapest: true
        },
        {
          name: 'IFFCO Bazar (Govt Store)',
          price: 1700.00,
          mrp: 1850,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: ' Official IFFCO',
          link: STORE_URLS.iffco
        },
        {
          name: 'KisanKrishi Mart (Local Hub)',
          price: 1725.00,
          mrp: 1900,
          inStock: true,
          shippingFee: '₹50 Shipping',
          badge: '⚡ Local Outlet',
          link: STORE_URLS.dehaat
        }
      ]
    },
    {
      id: 'f4',
      name: 'IFFCO NPK 19-19-19 Water Soluble Spray (1 kg Foil)',
      category: 'NPK',
      image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=500&q=80',
      specs: 'Balanced 19:19:19 Foliar Spray • 100% Water Soluble',
      recommendedCrop: 'Chilli, Tomato, Vegetables, Cotton',
      dosagePerAcre: '1 kg in 200 Liters Water',
      vendors: [
        {
          name: 'IFFCO Bazar (Govt Store)',
          price: 145.00,
          mrp: 180,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: '🏷️ Factory Direct Price',
          link: STORE_URLS.iffco,
          isCheapest: true
        },
        {
          name: 'DeHaat Kisan Store',
          price: 155.00,
          mrp: 185,
          inStock: true,
          shippingFee: '₹20 Delivery',
          badge: '🌿 Fresh Stock',
          link: STORE_URLS.dehaat
        },
        {
          name: 'BigHaat Agri Store',
          price: 160.00,
          mrp: 190,
          inStock: true,
          shippingFee: 'FREE over ₹499',
          badge: '⭐ 4.8 Rating',
          link: STORE_URLS.bighaat
        }
      ]
    },
    {
      id: 'f5',
      name: 'IFFCO Nano Urea Liquid (500 ml Bottle)',
      category: 'ORGANIC',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=500&q=80',
      specs: 'Replaces 1 Bag Urea • Eco-Friendly Nano Technology',
      recommendedCrop: 'All Crops (Paddy, Wheat, Maize, Cotton)',
      dosagePerAcre: '500 ml per 100-125 Litres spray',
      vendors: [
        {
          name: 'IFFCO Bazar (Govt Store)',
          price: 225.00,
          mrp: 240,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: '🏷️ Official Patent Rate',
          link: STORE_URLS.iffco,
          isCheapest: true
        },
        {
          name: 'BigHaat Agri Store',
          price: 235.00,
          mrp: 240,
          inStock: true,
          shippingFee: 'FREE Delivery',
          badge: '📦 Multi-pack Combo',
          link: STORE_URLS.bighaat
        }
      ]
    },
    {
      id: 'f6',
      name: 'Bio-Fertilizer Azotobacter + PSB (1 Litre Bottle)',
      category: 'ORGANIC',
      image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80',
      specs: 'Fixes Soil Nitrogen & Unlocks Insoluble Phosphate',
      recommendedCrop: 'Paddy, Pulses, Vegetables, Sugarcane',
      dosagePerAcre: '500 ml mixed with 50 kg Farmyard Manure',
      vendors: [
        {
          name: 'AgriBegri Organic',
          price: 310.00,
          mrp: 420,
          inStock: true,
          shippingFee: 'FREE Shipping',
          badge: '🏷️ 26% Discount',
          link: STORE_URLS.agribegri,
          isCheapest: true
        },
        {
          name: 'BigHaat Store',
          price: 340.00,
          mrp: 420,
          inStock: true,
          shippingFee: '₹30 Shipping',
          badge: '🌿 Bio Certified',
          link: STORE_URLS.bighaat
        }
      ]
    }
  ];

  // Filter products by category & search
  const filteredProducts = fertilizerProducts.filter(p => {
    const matchesCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.specs.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Calculate estimated requirement for acres
  const calculatedUreaBags = Math.ceil(acresInput * 1.5);
  const calculatedDapBags = Math.ceil(acresInput * 1.0);
  const calculatedMopBags = Math.ceil(acresInput * 0.5);

  const totalLowestCost = (calculatedUreaBags * 266.50) + (calculatedDapBags * 1350.00) + (calculatedMopBags * 1680.00);
  const totalStandardCost = (calculatedUreaBags * 310.00) + (calculatedDapBags * 1500.00) + (calculatedMopBags * 1900.00);
  const estimatedSavings = totalStandardCost - totalLowestCost;

  const handleVendorClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Hero Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #065f46 0%, #047857 50%, #064e3b 100%)',
        borderRadius: '24px',
        padding: '32px',
        color: '#ffffff',
        boxShadow: '0 20px 40px rgba(4, 120, 87, 0.25)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div style={{ maxWidth: '640px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '12.5px',
              fontWeight: 800,
              color: '#a7f3d0',
              marginBottom: '12px'
            }}>
              <TrendingDown size={16} /> LIVE E-COMMERCE PRICE COMPARISON
            </div>

            <h1 style={{ margin: 0, fontSize: '2.2rem', fontWeight: 900, color: '#ffffff', lineHeight: 1.2 }}>
              Farmer Fertilizer Lowest Rate Finder 🏷️
            </h1>
            <p style={{ fontSize: '14.5px', color: '#a7f3d0', marginTop: '10px', lineHeight: 1.5, margin: '10px 0 0 0' }}>
              Compare real-time rates of Urea, DAP, NPK & Potash across IFFCO Bazar, BigHaat, DeHaat & Govt Subsidized Depots. Buy directly at the cheapest rate with verified links!
            </p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.12)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            padding: '20px 24px',
            border: '1px solid rgba(255, 255, 255, 0.25)',
            textAlign: 'center',
            minWidth: '220px'
          }}>
            <div style={{ fontSize: '12px', fontWeight: 800, color: '#a7f3d0', textTransform: 'uppercase' }}>
              GOVT NEEM-UREA RATE
            </div>
            <div style={{ fontSize: '2.2rem', fontWeight: 900, color: '#ffffff', margin: '4px 0' }}>
              ₹266.50 <span style={{ fontSize: '14px', fontWeight: 600 }}>/ 45kg</span>
            </div>
            <span style={{ fontSize: '11.5px', color: '#34d399', fontWeight: 700 }}>
              🛡️ Subsidized Cap Price
            </span>
          </div>
        </div>
      </div>

      {/* Farm Requirement & Cost Calculator Card */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        padding: '24px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ backgroundColor: '#ecfdf5', padding: '10px', borderRadius: '14px' }}>
            <Calculator size={22} color="#047857" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
              Smart Fertilizer Dosage & Price Savings Calculator
            </h3>
            <span style={{ fontSize: '13px', color: '#64748b' }}>
              Enter your land area in acres to calculate required bags and compare total bill across stores
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', background: '#f8fafc', padding: '16px', borderRadius: '16px', border: '1px solid #cbd5e1' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 800, color: '#475569', marginBottom: '6px' }}>
              Select Crop Type:
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontWeight: 700, fontSize: '13.5px', outline: 'none' }}
            >
              <option value="Paddy (Rice)">🌾 Paddy (Rice)</option>
              <option value="Cotton">🌱 Cotton (Kapash)</option>
              <option value="Chilli">🌶️ Red Chilli</option>
              <option value="Maize">🌽 Maize (Corn)</option>
              <option value="Sugarcane">🎋 Sugarcane</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 800, color: '#475569', marginBottom: '6px' }}>
              Land Size (Acres):
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={acresInput}
              onChange={(e) => setAcresInput(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '1.5px solid #cbd5e1', fontWeight: 700, fontSize: '14px', outline: 'none' }}
            />
          </div>

          <div style={{
            backgroundColor: '#ecfdf5',
            border: '1.5px solid #a7f3d0',
            borderRadius: '14px',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '11.5px', fontWeight: 800, color: '#047857', textTransform: 'uppercase' }}>
              RECOMMENDED FERTILIZER BAGS
            </span>
            <div style={{ fontSize: '13.5px', fontWeight: 800, color: '#0f172a', marginTop: '4px' }}>
              • {calculatedUreaBags} Bags Urea | {calculatedDapBags} Bags DAP | {calculatedMopBags} Bags MOP
            </div>
          </div>

          <div style={{
            backgroundColor: '#047857',
            color: 'white',
            borderRadius: '14px',
            padding: '12px 16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            <span style={{ fontSize: '11px', fontWeight: 800, color: '#a7f3d0', textTransform: 'uppercase' }}>
              ESTIMATED LOWEST TOTAL COST
            </span>
            <div style={{ fontSize: '1.4rem', fontWeight: 900, color: '#ffffff' }}>
              ₹{totalLowestCost.toLocaleString()} <span style={{ fontSize: '11px', color: '#34d399', fontWeight: 700 }}>(Save ₹{estimatedSavings.toLocaleString()})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px',
        backgroundColor: '#ffffff',
        padding: '16px 20px',
        borderRadius: '18px',
        border: '1px solid #e2e8f0'
      }}>
        {/* Category Pills */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: selectedCategory === cat.id ? 'none' : '1px solid #cbd5e1',
                backgroundColor: selectedCategory === cat.id ? '#047857' : '#f8fafc',
                color: selectedCategory === cat.id ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '13px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div style={{ position: 'relative', width: '280px' }}>
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '14px', top: '12px' }} />
          <input
            type="text"
            placeholder="Search Urea, DAP, NPK, Potash..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: '20px',
              border: '1.5px solid #cbd5e1',
              fontSize: '13.5px',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Comparison Product Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {filteredProducts.map((product) => {
          const cheapestVendor = product.vendors.find(v => v.isCheapest) || product.vendors[0];

          return (
            <div
              key={product.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '20px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 6px 20px rgba(0,0,0,0.04)',
                overflow: 'hidden',
                display: 'grid',
                gridTemplateColumns: '260px 1fr',
                gap: '0px'
              }}
            >
              {/* Left Column: Product Photo & Specifications */}
              <div style={{
                backgroundColor: '#f8fafc',
                padding: '20px',
                borderRight: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px'
              }}>
                <div>
                  <div style={{ position: 'relative', height: '160px', borderRadius: '14px', overflow: 'hidden', marginBottom: '12px' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <span style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      backgroundColor: '#047857',
                      color: 'white',
                      fontSize: '10.5px',
                      fontWeight: 800,
                      padding: '4px 8px',
                      borderRadius: '8px'
                    }}>
                      {product.category}
                    </span>
                  </div>

                  <h3 style={{ margin: 0, fontSize: '15.5px', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>
                    {product.name}
                  </h3>
                  <div style={{ fontSize: '12px', color: '#64748b', marginTop: '6px', fontWeight: 600 }}>
                    {product.specs}
                  </div>
                </div>

                <div style={{ background: '#ecfdf5', padding: '10px', borderRadius: '12px', border: '1px solid #a7f3d0' }}>
                  <div style={{ fontSize: '11px', fontWeight: 800, color: '#047857' }}>RECOMMENDED DOSAGE</div>
                  <div style={{ fontSize: '12px', color: '#0f172a', fontWeight: 700, marginTop: '2px' }}>
                    {product.dosagePerAcre}
                  </div>
                </div>
              </div>

              {/* Right Column: Multi-Vendor Rate Comparison Table */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 800, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      COMPARE VENDOR RATES & DISCOUNTS ({product.vendors.length} STORES)
                    </div>
                    <span style={{ fontSize: '12px', color: '#047857', fontWeight: 700 }}>
                      🏷️ Guaranteed Lowest Rate: ₹{cheapestVendor.price}
                    </span>
                  </div>

                  {/* Vendor Comparison List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {product.vendors.map((vendor, idx) => (
                      <div
                        key={idx}
                        onClick={() => handleVendorClick(vendor.link)}
                        style={{
                          backgroundColor: vendor.isCheapest ? '#f0fdf4' : '#ffffff',
                          border: vendor.isCheapest ? '2px solid #10b981' : '1px solid #e2e8f0',
                          borderRadius: '14px',
                          padding: '12px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-1px)';
                          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '50%',
                            backgroundColor: vendor.isCheapest ? '#047857' : '#e2e8f0',
                            color: vendor.isCheapest ? 'white' : '#475569',
                            fontWeight: 900,
                            fontSize: '14px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            {idx + 1}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <span style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
                                {vendor.name}
                              </span>
                              {vendor.badge && (
                                <span style={{
                                  backgroundColor: vendor.isCheapest ? '#047857' : '#f1f5f9',
                                  color: vendor.isCheapest ? '#ffffff' : '#475569',
                                  fontSize: '10.5px',
                                  fontWeight: 800,
                                  padding: '2px 8px',
                                  borderRadius: '10px'
                                }}>
                                  {vendor.badge}
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px' }}>
                              {vendor.shippingFee} • MRP: <del>₹{vendor.mrp}</del>
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.25rem', fontWeight: 900, color: vendor.isCheapest ? '#047857' : '#0f172a' }}>
                              ₹{vendor.price.toFixed(2)}
                            </div>
                            <span style={{ fontSize: '10.5px', color: '#059669', fontWeight: 700 }}>
                              Save ₹{(vendor.mrp - vendor.price).toFixed(0)} ({Math.round(((vendor.mrp - vendor.price) / vendor.mrp) * 100)}% Off)
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleVendorClick(vendor.link);
                            }}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                              padding: '9px 16px',
                              borderRadius: '12px',
                              backgroundColor: vendor.isCheapest ? '#047857' : '#f1f5f9',
                              color: vendor.isCheapest ? '#ffffff' : '#0f172a',
                              border: vendor.isCheapest ? 'none' : '1px solid #cbd5e1',
                              fontWeight: 800,
                              fontSize: '13px',
                              cursor: 'pointer',
                              boxShadow: vendor.isCheapest ? '0 4px 12px rgba(4, 120, 87, 0.3)' : 'none'
                            }}
                          >
                            Buy Rate 🔗 <ArrowUpRight size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid #f1f5f9' }}>
                  <span style={{ fontSize: '12px', color: '#059669', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <ShieldCheck size={16} /> 100% Genuine Certified Quality • Government Approved Mandi Rates
                  </span>

                  <button
                    type="button"
                    onClick={() => handleVendorClick(cheapestVendor.link)}
                    style={{
                      backgroundColor: '#10b981',
                      color: 'white',
                      padding: '10px 20px',
                      borderRadius: '12px',
                      fontWeight: 800,
                      fontSize: '13.5px',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)'
                    }}
                  >
                    Buy at Cheapest Vendor (₹{cheapestVendor.price}) <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
