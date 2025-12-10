import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDates, setSelectedDates] = useState({ start: null, end: null });

  // Load sample data
  useEffect(() => {
    // Replace the vehicles array in your AppContext.js with this:

const sampleVehicles = [
  { 
    id: 1, 
    name: 'Toyota Corolla 2020', 
    price: 6200, 
    type: 'Sedan', 
    rating: 4.8, 
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Karachi',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    owner: { name: 'Amin Shah', rating: 4.9 },
    included: ['GPS', 'Insurance', 'AC']
  },
  { 
    id: 2, 
    name: 'Honda Civic 2021', 
    price: 7500, 
    type: 'Sedan', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Lahore',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    owner: { name: 'Ali Khan', rating: 4.7 },
    included: ['GPS', 'Insurance', 'AC', 'Bluetooth']
  },
  { 
    id: 3, 
    name: 'Suzuki Alto 2022', 
    price: 4500, 
    type: 'Hatchback', 
    rating: 4.5, 
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Islamabad',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 4,
    owner: { name: 'Sara Ahmed', rating: 4.8 },
    included: ['AC', 'Insurance']
  },
  { 
    id: 4, 
    name: 'Toyota Fortuner 2021', 
    price: 12000, 
    type: 'SUV', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1566474604553-9e9b4e3c77f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Karachi',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    owner: { name: 'Usman Malik', rating: 5.0 },
    included: ['GPS', 'Insurance', 'AC', 'Sunroof']
  },
  { 
    id: 5, 
    name: 'Mercedes-Benz C-Class', 
    price: 18000, 
    type: 'Luxury', 
    rating: 4.9, 
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Lahore',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    owner: { name: 'Imran Sheikh', rating: 4.9 },
    included: ['GPS', 'Insurance', 'Premium Sound', 'Heated Seats']
  },
  { 
    id: 6, 
    name: 'Toyota Hilux 2022', 
    price: 10000, 
    type: 'Pickup', 
    rating: 4.7, 
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
    location: 'Islamabad',
    fuel: 'Diesel',
    transmission: 'Manual',
    seats: 5,
    owner: { name: 'Kamran Ali', rating: 4.8 },
    included: ['GPS', 'Insurance', 'AC']
  },
];
    setVehicles(sampleVehicles);

    // Check if user is logged in
    const savedUser = localStorage.getItem('carConnectUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (email, password) => {
    // Mock login - in real app, this would be an API call
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email,
      phone: '+92 300 1234567',
      bookings: [],
      favorites: []
    };
    setUser(mockUser);
    localStorage.setItem('carConnectUser', JSON.stringify(mockUser));
    return mockUser;
  };

  const signup = (userData) => {
    // Mock signup
    const newUser = {
      id: Date.now(),
      ...userData,
      bookings: [],
      favorites: []
    };
    setUser(newUser);
    localStorage.setItem('carConnectUser', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('carConnectUser');
  };

  const bookVehicle = (vehicleId, startDate, endDate) => {
    const vehicle = vehicles.find(v => v.id === vehicleId);
    const booking = {
      id: Date.now(),
      vehicleId,
      userId: user?.id,
      startDate,
      endDate,
      total: vehicle?.price || 0,
      status: 'confirmed',
      date: new Date().toISOString()
    };
    setBookings([...bookings, booking]);
    return booking;
  };

  const searchVehicles = (query) => {
    if (!query.trim()) return vehicles;
    return vehicles.filter(vehicle => 
      vehicle.name.toLowerCase().includes(query.toLowerCase()) ||
      vehicle.type.toLowerCase().includes(query.toLowerCase()) ||
      vehicle.location.toLowerCase().includes(query.toLowerCase())
    );
  };

  const filteredVehicles = searchVehicles(searchQuery);

  const value = {
    user,
    vehicles: filteredVehicles,
    bookings,
    searchQuery,
    selectedDates,
    setSearchQuery,
    setSelectedDates,
    login,
    signup,
    logout,
    bookVehicle
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};