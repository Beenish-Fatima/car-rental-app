export const getCarImage = (carName, type) => {
  const imageMap = {
    'Toyota Corolla': 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Honda Civic': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Suzuki Alto': 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Toyota Fortuner': 'https://images.unsplash.com/photo-1566474604553-9e9b4e3c77f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Mercedes-Benz': 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Toyota Hilux': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  };

  // Find matching key
  for (const [key, url] of Object.entries(imageMap)) {
    if (carName.includes(key)) {
      return url;
    }
  }

  // Fallback based on type
  const typeImages = {
    'Sedan': 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'SUV': 'https://images.unsplash.com/photo-1566474604553-9e9b4e3c77f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Hatchback': 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Luxury': 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    'Pickup': 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  };

  return typeImages[type] || `https://via.placeholder.com/800x400/374151/FFFFFF?text=${encodeURIComponent(type || 'Car')}`;
};

export const getPlaceholderImage = (text, width = 800, height = 400) => {
  return `https://via.placeholder.com/${width}x${height}/374151/FFFFFF?text=${encodeURIComponent(text)}`;
};