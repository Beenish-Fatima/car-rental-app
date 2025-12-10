import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  
  const slides = [
    {
      title: "Find Your Perfect Ride",
      description: "Search from thousands of vehicles near you",
      color: "#4F46E5"
    },
    {
      title: "Flexible Rentals",
      description: "Hourly, daily, or weekly - choose what works for you",
      color: "#10B981"
    },
    {
      title: "Earn Money",
      description: "List your vehicle and earn passive income",
      color: "#F59E0B"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #111827 0%, #1F2937 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 20% 50%, rgba(79, 70, 229, 0.1) 0%, transparent 50%)',
        animation: 'pulse 4s ease-in-out infinite'
      }} />
      
      {/* Logo */}
      <div style={{
        marginBottom: '60px',
        textAlign: 'center',
        animation: 'fadeIn 1s ease-out'
      }}>
        <div style={{
          fontSize: '64px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #CBD5E1 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '10px'
        }}>
          CarConnect
        </div>
        <div style={{
          fontSize: '20px',
          color: '#9CA3AF',
          letterSpacing: '2px',
          fontWeight: '300'
        }}>
          RIDE, RENT, REPEAT
        </div>
      </div>
      
      {/* Slideshow */}
      <div style={{
        width: '100%',
        maxWidth: '500px',
        height: '200px',
        position: 'relative',
        marginBottom: '50px'
      }}>
        {slides.map((slide, index) => (
          <div
            key={index}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              opacity: index === activeIndex ? 1 : 0,
              transform: `translateX(${index === activeIndex ? 0 : index < activeIndex ? '-100%' : '100%'})`,
              transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
              padding: '40px',
              backgroundColor: 'rgba(31, 41, 55, 0.8)',
              borderRadius: '24px',
              backdropFilter: 'blur(10px)',
              border: `1px solid ${slide.color}20`,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'center'
            }}
          >
            <div style={{
              width: '60px',
              height: '60px',
              backgroundColor: `${slide.color}20`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              border: `2px solid ${slide.color}`
            }}>
              <div style={{ fontSize: '24px' }}>
                {['🚗', '⏱️', '💰'][index]}
              </div>
            </div>
            <h3 style={{
              fontSize: '24px',
              fontWeight: 'bold',
              marginBottom: '10px',
              color: '#FFFFFF'
            }}>
              {slide.title}
            </h3>
            <p style={{
              color: '#9CA3AF',
              fontSize: '16px',
              lineHeight: '1.5'
            }}>
              {slide.description}
            </p>
          </div>
        ))}
        
        {/* Dots */}
        <div style={{
          position: 'absolute',
          bottom: '-40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '10px'
        }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: index === activeIndex ? '#4F46E5' : '#374151',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Action Buttons */}
      <div style={{
        display: 'flex',
        gap: '15px',
        width: '100%',
        maxWidth: '400px',
        animation: 'slideUp 0.8s ease-out 0.3s both'
      }}>
        <button
          onClick={() => navigate('/login')}
          style={{
            flex: 1,
            padding: '18px',
            backgroundColor: 'transparent',
            color: '#FFFFFF',
            border: '2px solid #4F46E5',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#4F46E520';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
          }}
        >
          Login
        </button>
        <button
          onClick={() => navigate('/home')}
          style={{
            flex: 1,
            padding: '18px',
            backgroundColor: '#4F46E5',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            fontSize: '16px',
            fontWeight: '600',
            transition: 'all 0.3s',
            boxShadow: '0 4px 20px rgba(79, 70, 229, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#4338CA';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#4F46E5';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          Get Started
        </button>
      </div>
      
      <style jsx="true">{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Welcome;