import React from 'react';
import { Home, Search, PlusCircle, MessageCircle, User } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Top Bar */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        padding: '16px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        zIndex: 1000
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: '#4F46E5',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
              CC
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '24px', color: '#4F46E5' }}>CarConnect</span>
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button style={{ 
              backgroundColor: '#4F46E5', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '20px',
              fontWeight: 'bold'
            }}>
              List Your Vehicle
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ 
        paddingTop: '80px',
        paddingBottom: '80px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {children}
      </div>

      {/* Bottom Navigation */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        padding: '12px 0',
        boxShadow: '0 -2px 10px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-around',
        zIndex: 1000
      }}>
        <NavItem icon={<Home size={24} />} label="Home" active={true} />
        <NavItem icon={<Search size={24} />} label="Search" />
        <NavItem icon={<PlusCircle size={24} />} label="Add" />
        <NavItem icon={<MessageCircle size={24} />} label="Messages" />
        <NavItem icon={<User size={24} />} label="Profile" />
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }) => {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      cursor: 'pointer',
      color: active ? '#4F46E5' : '#666'
    }}>
      {icon}
      <span style={{ fontSize: '12px', marginTop: '4px' }}>{label}</span>
    </div>
  );
};

export default Layout;