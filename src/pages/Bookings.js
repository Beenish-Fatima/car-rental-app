import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Car, MapPin, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Bookings = () => {
  const navigate = useNavigate();
  const { user, bookings, vehicles } = useApp();

  const getVehicleById = (id) => {
    return vehicles.find(v => v.id === id) || {};
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#FFFFFF', marginBottom: '20px' }}>Please login to view your bookings</h2>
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

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#FFFFFF', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>My Bookings</h1>
            <p style={{ color: '#9CA3AF' }}>Manage your trips and rentals</p>
          </div>
          <button
            onClick={() => navigate('/home')}
            style={{
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            Book New Vehicle
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
          {[
            { label: 'Total Bookings', value: bookings.length, color: '#4F46E5' },
            { label: 'Active', value: bookings.filter(b => b.status === 'active').length, color: '#10B981' },
            { label: 'Upcoming', value: bookings.filter(b => b.status === 'upcoming').length, color: '#F59E0B' },
            { label: 'Completed', value: bookings.filter(b => b.status === 'completed').length, color: '#6B7280' }
          ].map((stat, index) => (
            <div key={index} style={{
              backgroundColor: '#111827',
              borderRadius: '12px',
              padding: '24px',
              borderLeft: `4px solid ${stat.color}`
            }}>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: stat.color }}>{stat.value}</div>
              <div style={{ color: '#9CA3AF', fontSize: '14px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bookings List */}
        <div>
          {bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <Calendar size={64} color="#374151" style={{ marginBottom: '20px' }} />
              <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>No bookings yet</h3>
              <p style={{ color: '#9CA3AF', marginBottom: '30px' }}>
                Start exploring vehicles and make your first booking!
              </p>
              <button
                onClick={() => navigate('/home')}
                style={{
                  backgroundColor: '#4F46E5',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '12px 32px',
                  borderRadius: '8px',
                  fontSize: '16px'
                }}
              >
                Browse Vehicles
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {bookings.map(booking => {
                const vehicle = getVehicleById(booking.vehicleId);
                return (
                  <div key={booking.id} style={{
                    backgroundColor: '#111827',
                    borderRadius: '16px',
                    padding: '24px',
                    border: '1px solid #374151'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <div style={{ fontSize: '40px' }}>{vehicle.image || '🚗'}</div>
                        <div>
                          <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>{vehicle.name}</h3>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#9CA3AF', fontSize: '14px' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <MapPin size={16} />
                              {vehicle.location}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Car size={16} />
                              {vehicle.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div style={{
                        backgroundColor: booking.status === 'confirmed' ? '#10B98120' : '#F59E0B20',
                        color: booking.status === 'confirmed' ? '#10B981' : '#F59E0B',
                        padding: '8px 16px',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: '500',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px'
                      }}>
                        {booking.status === 'confirmed' ? <CheckCircle size={16} /> : <Clock size={16} />}
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '20px' }}>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '4px' }}>Booking ID</div>
                        <div style={{ fontWeight: '500' }}>#{booking.id.toString().slice(-6)}</div>
                      </div>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '4px' }}>Pickup Date</div>
                        <div style={{ fontWeight: '500' }}>{formatDate(booking.startDate)}</div>
                      </div>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '4px' }}>Return Date</div>
                        <div style={{ fontWeight: '500' }}>{formatDate(booking.endDate)}</div>
                      </div>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '4px' }}>Total Amount</div>
                        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#4F46E5' }}>
                          PKR {booking.total.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button
                        style={{
                          backgroundColor: '#4F46E5',
                          color: '#FFFFFF',
                          border: 'none',
                          padding: '12px 24px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        View Details
                      </button>
                      <button
                        style={{
                          backgroundColor: 'transparent',
                          color: '#EF4444',
                          border: '1px solid #EF4444',
                          padding: '12px 24px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Cancel Booking
                      </button>
                      <button
                        style={{
                          backgroundColor: 'transparent',
                          color: '#9CA3AF',
                          border: '1px solid #374151',
                          padding: '12px 24px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Contact Owner
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Bookings;