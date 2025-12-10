import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, Shield, CreditCard, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, logout } = useApp();

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#FFFFFF', marginBottom: '20px' }}>Please login to view your profile</h2>
          <button
            onClick={() => navigate('/login')}
            style={{
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px'
            }}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#FFFFFF', padding: '20px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>My Profile</h1>
          <p style={{ color: '#9CA3AF' }}>Manage your account and settings</p>
        </div>

        {/* Profile Card */}
        <div style={{
          backgroundColor: '#111827',
          borderRadius: '16px',
          padding: '32px',
          border: '1px solid #374151',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
            <div style={{
              width: '80px',
              height: '80px',
              backgroundColor: '#4F46E5',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '32px',
              fontWeight: 'bold'
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '8px' }}>{user.name}</h2>
              <p style={{ color: '#9CA3AF', marginBottom: '4px' }}>{user.email}</p>
              <p style={{ color: '#9CA3AF' }}>{user.phone || 'No phone number added'}</p>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '32px' }}>
            {[
              { label: 'Total Bookings', value: user.bookings?.length || 0 },
              { label: 'Active Trips', value: 0 },
              { label: 'Member Since', value: '2024' }
            ].map((stat, index) => (
              <div key={index} style={{
                backgroundColor: '#1F2937',
                borderRadius: '12px',
                padding: '20px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4F46E5' }}>{stat.value}</div>
                <div style={{ color: '#9CA3AF', fontSize: '14px' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Settings Menu */}
        <div style={{
          backgroundColor: '#111827',
          borderRadius: '16px',
          padding: '32px',
          border: '1px solid #374151'
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '24px' }}>Account Settings</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { icon: <User size={20} />, label: 'Personal Information', onClick: () => alert('Edit personal info') },
              { icon: <CreditCard size={20} />, label: 'Payment Methods', onClick: () => alert('Manage payments') },
              { icon: <Shield size={20} />, label: 'Privacy & Security', onClick: () => alert('Privacy settings') },
              { icon: <Settings size={20} />, label: 'Preferences', onClick: () => alert('App preferences') },
              { icon: <HelpCircle size={20} />, label: 'Help & Support', onClick: () => alert('Contact support') }
            ].map((item, index) => (
              <button
                key={index}
                onClick={item.onClick}
                style={{
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '12px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  color: '#FFFFFF',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#374151';
                  e.currentTarget.style.borderColor = '#4F46E5';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#1F2937';
                  e.currentTarget.style.borderColor = '#374151';
                }}
              >
                <div style={{ color: '#4F46E5' }}>
                  {item.icon}
                </div>
                <span style={{ fontSize: '16px', fontWeight: '500' }}>{item.label}</span>
              </button>
            ))}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: '#1F2937',
                border: '1px solid #EF4444',
                borderRadius: '12px',
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                color: '#EF4444',
                cursor: 'pointer',
                transition: 'all 0.3s',
                marginTop: '8px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#EF444420';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1F2937';
              }}
            >
              <LogOut size={20} />
              <span style={{ fontSize: '16px', fontWeight: '500' }}>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;