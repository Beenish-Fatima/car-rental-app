import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Shield, Navigation, Droplet, User, Calendar, Check, MapPin, Car } from 'lucide-react';
import { useApp } from '../context/AppContext';

const VehicleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, vehicles, bookVehicle } = useApp();
  const [bookingDates, setBookingDates] = useState({ start: null, end: null });
  
  const vehicle = vehicles.find(v => v.id === parseInt(id));

  if (!vehicle) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '20px' }}>Vehicle not found</h2>
          <button
            onClick={() => navigate('/home')}
            style={{
              backgroundColor: '#4F46E5',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px'
            }}
          >
            Browse Vehicles
          </button>
        </div>
      </div>
    );
  }

  const handleBookNow = () => {
    if (!user) {
      alert('Please login to book this vehicle');
      navigate('/login');
      return;
    }

    if (!bookingDates.start || !bookingDates.end) {
      alert('Please select booking dates');
      return;
    }

    const booking = bookVehicle(vehicle.id, bookingDates.start, bookingDates.end);
    alert(`Successfully booked ${vehicle.name}! Booking ID: #${booking.id}`);
    navigate('/bookings');
  };

  const formatCurrency = (amount) => {
    return `PKR ${amount.toLocaleString()}`;
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#FFFFFF', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            backgroundColor: 'transparent',
            color: '#9CA3AF',
            border: '1px solid #374151',
            padding: '10px 20px',
            borderRadius: '8px',
            marginBottom: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer'
          }}
        >
          ← Back
        </button>

        {/* Vehicle Info */}
        <div style={{
          backgroundColor: '#111827',
          borderRadius: '16px',
          padding: '32px',
          border: '1px solid #374151',
          marginBottom: '32px'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
            {/* Vehicle Image & Details */}
            <div>
             <div style={{
  backgroundColor: '#374151',
  height: '300px',
  borderRadius: '16px',
  overflow: 'hidden',
  position: 'relative',
  marginBottom: '24px'
}}>
  <img
    src={vehicle.image}
    alt={vehicle.name}
    style={{
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }}
    onError={(e) => {
      e.target.src = `https://via.placeholder.com/800x400/374151/FFFFFF?text=${encodeURIComponent(vehicle.name)}`;
    }}
  />
  <div style={{
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
    padding: '20px',
    color: '#FFFFFF'
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{
        backgroundColor: '#4F46E5',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        {vehicle.type}
      </div>
      <div style={{
        backgroundColor: '#10B981',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        {vehicle.fuel}
      </div>
    </div>
  </div>
</div>
              
              <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Car size={20} color="#9CA3AF" />
                  <span style={{ color: '#9CA3AF' }}>{vehicle.type}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MapPin size={20} color="#9CA3AF" />
                  <span style={{ color: '#9CA3AF' }}>{vehicle.location}</span>
                </div>
              </div>

              {/* Inclusions */}
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Inclusions</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {vehicle.included.map((item, index) => (
                    <div key={index} style={{
                      backgroundColor: '#1F2937',
                      padding: '10px 16px',
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      fontSize: '14px'
                    }}>
                      <Check size={16} color="#10B981" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Booking Section */}
            <div>
              <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>{vehicle.name}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                <Star size={20} color="#FBBF24" fill="#FBBF24" />
                <span style={{ fontSize: '18px' }}>{vehicle.rating}</span>
                <span style={{ color: '#9CA3AF' }}>• {vehicle.transmission} • {vehicle.seats} seats</span>
              </div>

              {/* Owner Info */}
              <div style={{
                backgroundColor: '#1F2937',
                padding: '20px',
                borderRadius: '12px',
                marginBottom: '24px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    backgroundColor: '#4F46E520',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <User size={24} color="#4F46E5" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '18px' }}>{vehicle.owner.name}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#9CA3AF' }}>
                      <Star size={16} color="#FBBF24" fill="#FBBF24" />
                      <span>{vehicle.owner.rating} Owner Rating</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => alert(`Contacting ${vehicle.owner.name}...`)}
                  style={{
                    backgroundColor: '#374151',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '10px',
                    borderRadius: '8px',
                    width: '100%',
                    fontSize: '14px'
                  }}
                >
                  Contact Owner
                </button>
              </div>

              {/* Pricing */}
              <div style={{
                backgroundColor: '#1F2937',
                padding: '24px',
                borderRadius: '12px',
                marginBottom: '24px'
              }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px' }}>Pricing</h3>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                  <PriceCard duration="Hourly" price="PKR 1,500" />
                  <PriceCard duration="Daily" price={formatCurrency(vehicle.price)} />
                  <PriceCard duration="Weekly" price="PKR 35,000" />
                </div>

                {/* Booking Dates */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '8px', fontSize: '14px' }}>
                    Select Booking Dates
                  </label>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <input
                      type="date"
                      value={bookingDates.start || ''}
                      onChange={(e) => setBookingDates({...bookingDates, start: e.target.value})}
                      style={{
                        flex: 1,
                        padding: '12px',
                        backgroundColor: '#111827',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#FFFFFF'
                      }}
                    />
                    <input
                      type="date"
                      value={bookingDates.end || ''}
                      onChange={(e) => setBookingDates({...bookingDates, end: e.target.value})}
                      style={{
                        flex: 1,
                        padding: '12px',
                        backgroundColor: '#111827',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                        color: '#FFFFFF'
                      }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleBookNow}
                  style={{
                    width: '100%',
                    padding: '18px',
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  {user ? 'Book Now' : 'Login to Book'}
                </button>
              </div>

              {/* Special Offer */}
              <div style={{
                backgroundColor: '#10B98120',
                border: '1px solid #10B981',
                padding: '16px',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div style={{ color: '#10B981', fontWeight: 'bold', marginBottom: '4px' }}>
                  SPECIAL OFFER
                </div>
                <div style={{ color: '#FFFFFF', fontSize: '14px' }}>
                  20% OFF on weekly bookings. Use code: <strong>WEEKLY20</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PriceCard = ({ duration, price }) => (
  <div style={{ flex: 1, textAlign: 'center', backgroundColor: '#111827', padding: '16px', borderRadius: '8px' }}>
    <div style={{ color: '#9CA3AF', fontSize: '14px', marginBottom: '8px' }}>{duration}</div>
    <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#4F46E5' }}>{price}</div>
  </div>
);

export default VehicleDetails;