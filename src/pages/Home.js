import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Car, PlusCircle, MessageCircle, User, Star, ChevronRight, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, vehicles, searchQuery, setSearchQuery, selectedDates, setSelectedDates } = useApp();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    transmission: '',
    fuel: ''
  });

  const sharedRides = [
    { id: 1, type: 'Van', time: '4:00 PM', price: 'PKR 600', seats: 12 },
    { id: 2, type: 'Bus', time: '6:00 PM', price: 'PKR 450', seats: 30 },
  ];
  
  const quickActions = [
    { 
      icon: <Car size={24} />, 
      title: 'Rent a Vehicle', 
      desc: 'Hourly, daily rentals', 
      color: '#4F46E5',
      onClick: () => navigate('/vehicle/1')
    },
    { 
      icon: <PlusCircle size={24} />, 
      title: 'List Vehicle', 
      desc: 'Earn from your car', 
      color: '#10B981',
      onClick: () => alert('List Vehicle feature coming soon!')
    },
    { 
      icon: <Users size={24} />, 
      title: 'Shared Rides', 
      desc: 'Share & save money', 
      color: '#F59E0B',
      onClick: () => document.getElementById('shared-rides').scrollIntoView({ behavior: 'smooth' })
    },
    { 
      icon: <Calendar size={24} />, 
      title: 'Bookings', 
      desc: 'Manage your trips', 
      color: '#EF4444',
      onClick: () => navigate('/bookings')
    },
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    // Search logic is handled by context
  };

  const applyFilters = () => {
    // Filter logic would be implemented here
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      minPrice: '',
      maxPrice: '',
      transmission: '',
      fuel: ''
    });
  };

  const formatCurrency = (amount) => {
    return `PKR ${amount.toLocaleString()}`;
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0a0a0a', color: '#ffffff' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#111827',
        padding: '16px 20px',
        borderBottom: '1px solid #374151',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', maxWidth: '1200px', margin: '0 auto' }}>
          <div 
            style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
            onClick={() => navigate('/home')}
          >
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              CC
            </div>
            <div style={{ fontWeight: 'bold', fontSize: '22px' }}>
              Car<span style={{ color: '#4F46E5' }}>Connect</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            {user ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px',
                    height: '32px',
                    backgroundColor: '#4F46E5',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: 'bold'
                  }}>
                    {user.name.charAt(0)}
                  </div>
                  <span style={{ color: '#D1D5DB' }}>{user.name}</span>
                </div>
                <button
                  onClick={() => navigate('/profile')}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#D1D5DB',
                    border: '1px solid #374151',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Profile
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  style={{
                    backgroundColor: 'transparent',
                    color: '#D1D5DB',
                    border: '1px solid #374151',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  style={{
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '8px 20px',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
        padding: '60px 20px',
        textAlign: 'center',
        borderBottom: '1px solid #374151'
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 'bold',
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #CBD5E1 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          RIDE, RENT, REPEAT
        </h1>
        <p style={{ fontSize: '18px', color: '#9CA3AF', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          Find your perfect ride in seconds
        </p>

        {/* Search Bar */}
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <form onSubmit={handleSearch}>
            <div style={{
              backgroundColor: '#1F2937',
              borderRadius: '16px',
              padding: '24px',
              border: '1px solid #374151'
            }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto auto', gap: '16px', alignItems: 'center' }}>
                {/* Location */}
                <div style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '16px', border: '1px solid #374151' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin color="#9CA3AF" size={20} />
                    <input
                      type="text"
                      placeholder="Search for a vehicle or destination"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#FFFFFF',
                        fontSize: '16px',
                        width: '100%'
                      }}
                    />
                  </div>
                </div>
                
                {/* Date Input */}
                <div style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '16px', border: '1px solid #374151' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Calendar color="#9CA3AF" size={20} />
                    <input
                      type="text"
                      placeholder="Select dates"
                      style={{
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: '#FFFFFF',
                        fontSize: '16px',
                        width: '100%'
                      }}
                    />
                  </div>
                </div>
                
                {/* Filter Button */}
                <button
                  type="button"
                  onClick={() => setShowFilters(!showFilters)}
                  style={{
                    backgroundColor: '#374151',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}
                >
                  <Filter size={20} />
                  Filters
                </button>
                
                {/* Search Button */}
                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '16px 32px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Search size={20} />
                  Search
                </button>
              </div>

              {/* Filters Panel */}
              {showFilters && (
                <div style={{
                  marginTop: '24px',
                  padding: '24px',
                  backgroundColor: '#111827',
                  borderRadius: '12px',
                  border: '1px solid #374151'
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '20px' }}>
                    {/* Vehicle Type */}
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', marginBottom: '8px' }}>Vehicle Type</label>
                      <select
                        value={filters.type}
                        onChange={(e) => setFilters({...filters, type: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px',
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#FFFFFF'
                        }}
                      >
                        <option value="">All Types</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Hatchback">Hatchback</option>
                        <option value="Convertible">Convertible</option>
                      </select>
                    </div>

                    {/* Price Range */}
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', marginBottom: '8px' }}>Min Price</label>
                      <input
                        type="number"
                        placeholder="Min"
                        value={filters.minPrice}
                        onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px',
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#FFFFFF'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', marginBottom: '8px' }}>Max Price</label>
                      <input
                        type="number"
                        placeholder="Max"
                        value={filters.maxPrice}
                        onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px',
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#FFFFFF'
                        }}
                      />
                    </div>

                    {/* Transmission */}
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '14px', marginBottom: '8px' }}>Transmission</label>
                      <select
                        value={filters.transmission}
                        onChange={(e) => setFilters({...filters, transmission: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px',
                          backgroundColor: '#1F2937',
                          border: '1px solid #374151',
                          borderRadius: '8px',
                          color: '#FFFFFF'
                        }}
                      >
                        <option value="">Any</option>
                        <option value="Automatic">Automatic</option>
                        <option value="Manual">Manual</option>
                      </select>
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button
                      type="button"
                      onClick={applyFilters}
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
                      Apply Filters
                    </button>
                    <button
                      type="button"
                      onClick={clearFilters}
                      style={{
                        backgroundColor: 'transparent',
                        color: '#9CA3AF',
                        border: '1px solid #374151',
                        padding: '12px 24px',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: '500'
                      }}
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Quick Actions */}
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '40px', color: '#FFFFFF' }}>
          What would you like to do?
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {quickActions.map((action, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#111827',
                borderRadius: '16px',
                padding: '24px',
                border: '1px solid #374151',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.borderColor = action.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#374151';
              }}
              onClick={action.onClick}
            >
              <div style={{
                width: '56px',
                height: '56px',
                backgroundColor: `${action.color}20`,
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '20px',
                color: action.color
              }}>
                {action.icon}
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px', color: '#FFFFFF' }}>
                {action.title}
              </h3>
              <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
                {action.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Nearby Vehicles Section with Real Images */}
      <section style={{ padding: '60px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', color: '#FFFFFF' }}>
            Nearby Vehicles ({vehicles.length})
          </h2>
          <button
            style={{
              backgroundColor: 'transparent',
              color: '#4F46E5',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            View All
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
          {vehicles.map(vehicle => (
            <div
              key={vehicle.id}
              style={{
                backgroundColor: '#1F2937',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid #374151',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onClick={() => navigate(`/vehicle/${vehicle.id}`)}
            >
              {/* Vehicle Image with Real Photo */}
              <div style={{
                height: '200px',
                backgroundColor: '#374151',
                position: 'relative',
                overflow: 'hidden'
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
                    e.target.src = `https://via.placeholder.com/400x200/374151/FFFFFF?text=${encodeURIComponent(vehicle.type)}`;
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: 'rgba(17, 24, 39, 0.8)',
                  color: '#FFFFFF',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '500',
                  backdropFilter: 'blur(4px)'
                }}>
                  {vehicle.location}
                </div>
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: 'rgba(79, 70, 229, 0.8)',
                  color: '#FFFFFF',
                  padding: '4px 8px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '500',
                  backdropFilter: 'blur(4px)'
                }}>
                  {vehicle.transmission}
                </div>
              </div>
              
              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#FFFFFF', marginBottom: '4px' }}>
                      {vehicle.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={16} color="#FBBF24" fill="#FBBF24" />
                      <span style={{ color: '#9CA3AF', fontSize: '14px' }}>
                        {vehicle.rating} • {vehicle.transmission} • {vehicle.seats} seats
                      </span>
                    </div>
                  </div>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4F46E5' }}>
                    {formatCurrency(vehicle.price)}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                  <span style={{
                    backgroundColor: '#374151',
                    color: '#9CA3AF',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '14px'
                  }}>
                    {vehicle.type}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/vehicle/${vehicle.id}`);
                    }}
                    style={{
                      backgroundColor: '#4F46E5',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '8px 20px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Special Offer */}
        <div style={{
          marginTop: '40px',
          backgroundColor: '#1F2937',
          borderRadius: '16px',
          padding: '24px',
          border: '2px solid #10B981',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ color: '#10B981', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>
              SPECIAL WEEKEND OFFER
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#FFFFFF' }}>
              20% OFF on all weekly rentals
            </h3>
            <p style={{ color: '#9CA3AF', marginTop: '8px' }}>
              Use code: <strong style={{ color: '#10B981' }}>WEEKEND20</strong>
            </p>
          </div>
          <button
            onClick={() => {
              if (!user) {
                navigate('/login');
                return;
              }
              alert('Offer applied! 20% discount will be calculated at checkout.');
            }}
            style={{
              backgroundColor: '#10B981',
              color: '#FFFFFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500'
            }}
          >
            Claim Offer
          </button>
        </div>
      </section>

      {/* Shared Rides */}
      <section id="shared-rides" style={{ padding: '60px 20px', backgroundColor: '#111827', borderTop: '1px solid #374151' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '40px', color: '#FFFFFF' }}>
            Available Shared Rides
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '24px' }}>
            {sharedRides.map(ride => (
              <div
                key={ride.id}
                style={{
                  backgroundColor: '#1F2937',
                  borderRadius: '16px',
                  padding: '24px',
                  border: '1px solid #374151',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    backgroundColor: '#4F46E520',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px'
                  }}>
                    {ride.type === 'Van' ? '🚐' : '🚌'}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#FFFFFF', marginBottom: '4px' }}>
                      {ride.type}
                    </h3>
                    <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
                      {ride.seats} seats available
                    </p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div>
                    <div style={{ color: '#9CA3AF', fontSize: '14px' }}>Departure</div>
                    <div style={{ fontWeight: '600', color: '#FFFFFF' }}>{ride.time}</div>
                  </div>
                  <div>
                    <div style={{ color: '#9CA3AF', fontSize: '14px' }}>Price per seat</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#10B981' }}>
                      {ride.price}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => {
                    if (!user) {
                      navigate('/login');
                      return;
                    }
                    alert(`Joining ${ride.type} ride at ${ride.time}`);
                  }}
                  style={{
                    width: '100%',
                    backgroundColor: '#374151',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '12px',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '500'
                  }}
                >
                  {user ? 'Join Ride' : 'Login to Join'}
                </button>
              </div>
            ))}
          </div>
          
          {/* Group Booking Info */}
          <div style={{ marginTop: '40px', backgroundColor: '#1F2937', borderRadius: '16px', padding: '24px', border: '1px solid #374151' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#FFFFFF', marginBottom: '20px' }}>
              Group Booking
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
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
                  <div style={{ fontWeight: '600', color: '#FFFFFF' }}>Driver: Atif Khan</div>
                  <div style={{ color: '#9CA3AF', fontSize: '14px' }}>1 Seat Available</div>
                </div>
              </div>
              <button
                onClick={() => alert('Contacting driver...')}
                style={{
                  backgroundColor: '#4F46E5',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '10px 24px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Contact Driver
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: '0',
        left: '0',
        right: '0',
        backgroundColor: '#111827',
        borderTop: '1px solid #374151',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px 0',
        zIndex: 100
      }}>
        {[
          { 
            icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L2 7v13h6v-6h4v6h6V7z"/>
                  </svg>, 
            label: 'Home', 
            active: true,
            onClick: () => navigate('/home')
          },
          { 
            icon: <Search size={24} />, 
            label: 'Search',
            onClick: () => document.querySelector('form')?.scrollIntoView({ behavior: 'smooth' })
          },
          { 
            icon: <PlusCircle size={24} />, 
            label: 'Add',
            onClick: () => alert('Add Vehicle feature coming soon!')
          },
          { 
            icon: <MessageCircle size={24} />, 
            label: 'Messages',
            onClick: () => alert('Messages feature coming soon!')
          },
          { 
            icon: <User size={24} />, 
            label: 'Profile',
            onClick: () => user ? navigate('/profile') : navigate('/login')
          }
        ].map((item, index) => (
          <div
            key={index}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              color: item.active ? '#4F46E5' : '#9CA3AF',
              cursor: 'pointer',
              padding: '8px 16px',
              borderRadius: '12px',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#374151';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
            onClick={item.onClick}
          >
            {item.icon}
            <span style={{ fontSize: '12px', marginTop: '4px' }}>{item.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};

export default Home;