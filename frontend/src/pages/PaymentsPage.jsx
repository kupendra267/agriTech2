import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Download, CheckCircle2, ArrowUpRight, ArrowDownLeft, Wallet } from 'lucide-react';

export default function PaymentsPage({ user, currentRole }) {
  const isFarmer = currentRole === 'farmer';

  const [transactions] = useState([
    {
      id: 'tx_901',
      date: 'Today, 09:30 AM',
      description: 'Tractor Ploughing - Sri Krishna Machinery',
      amount: '₹2,850',
      type: 'ESCROW_HOLD',
      status: 'HELD_IN_ESCROW'
    },
    {
      id: 'tx_902',
      date: 'Yesterday, 04:15 PM',
      description: 'Drone Spraying - Telangana Kisan Drone Services',
      amount: '₹1,350',
      status: 'COMPLETED',
      type: 'PAYOUT_RELEASED'
    },
    {
      id: 'tx_903',
      date: '28 Jul 2026',
      description: 'Harvester Service Deposit Refund',
      amount: '₹500',
      status: 'REFUNDED',
      type: 'CREDIT'
    }
  ]);

  const handleDownloadInvoice = (txId) => {
    alert(`Downloading PDF Invoice & Receipt for Transaction ID: ${txId}`);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
      {/* Top Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #047857 0%, #065f46 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '28px',
        marginBottom: '28px',
        boxShadow: '0 8px 24px rgba(4, 120, 87, 0.2)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={26} color="#34d399" />
          <h1 style={{ margin: 0, fontSize: '1.7rem', fontWeight: 800, color: 'white' }}>
            AgriTech Escrow Wallet & Digital Payments
          </h1>
        </div>
        <p style={{ margin: '6px 0 0 0', fontSize: '0.9rem', color: '#a7f3d0' }}>
          100% Secure Escrow Protocol. Payment is only released to providers upon verified job completion.
        </p>
      </div>

      {/* Summary Stat Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '28px'
      }}>
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '18px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
        }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
            Funds in Escrow Hold
          </span>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#047857', marginTop: '6px' }}>
            ₹2,850
          </div>
          <span style={{ fontSize: '11.5px', color: '#10b981', fontWeight: 700 }}>
            🛡️ Protected pending field job sign-off
          </span>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '18px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
        }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
            {isFarmer ? 'Total Paid Completed' : 'Total Earnings Received'}
          </span>
          <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#0f172a', marginTop: '6px' }}>
            {isFarmer ? '₹18,450' : '₹1,42,800'}
          </div>
          <span style={{ fontSize: '11.5px', color: '#2563eb', fontWeight: 700 }}>
            UPI & Bank Transfer Supported
          </span>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '18px',
          padding: '20px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
        }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>
            Saved Payout UPI ID
          </span>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
            ramesh.reddy@okicici
          </div>
          <span style={{ fontSize: '11.5px', color: '#047857', fontWeight: 700 }}>
            Primary Settlement Account
          </span>
        </div>
      </div>

      {/* Transaction History Log */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        border: '1px solid #e2e8f0',
        padding: '24px',
        boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
      }}>
        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: 800, color: '#0f172a' }}>
          💳 Transaction History & Escrow Receipts
        </h3>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '12px', textTransform: 'uppercase' }}>
                <th style={{ padding: '12px 16px' }}>Tx ID & Description</th>
                <th style={{ padding: '12px 16px' }}>Date</th>
                <th style={{ padding: '12px 16px' }}>Amount</th>
                <th style={{ padding: '12px 16px' }}>Escrow Status</th>
                <th style={{ padding: '12px 16px' }}>Receipt</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} style={{ borderBottom: '1px solid #f8fafc', fontSize: '14px' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#0f172a' }}>
                    {tx.description}
                    <div style={{ fontSize: '11px', color: '#94a3b8' }}>ID: {tx.id}</div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#475569' }}>{tx.date}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 800, color: '#047857' }}>{tx.amount}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{
                      padding: '4px 10px',
                      borderRadius: '20px',
                      fontSize: '11px',
                      fontWeight: 800,
                      backgroundColor: tx.status === 'HELD_IN_ESCROW' ? '#fffbe6' : tx.status === 'COMPLETED' ? '#ecfdf5' : '#eff6ff',
                      color: tx.status === 'HELD_IN_ESCROW' ? '#d97706' : tx.status === 'COMPLETED' ? '#047857' : '#2563eb'
                    }}>
                      {tx.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <button
                      onClick={() => handleDownloadInvoice(tx.id)}
                      style={{
                        backgroundColor: '#f1f5f9',
                        border: '1px solid #cbd5e1',
                        borderRadius: '8px',
                        padding: '6px 12px',
                        fontSize: '12px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Download size={13} /> Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
