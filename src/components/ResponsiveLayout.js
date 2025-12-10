import React from 'react';

export const Container = ({ children, style = {} }) => {
  return (
    <div style={{
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1.5rem',
      ...style
    }}>
      {children}
    </div>
  );
};

export const Row = ({ children, style = {} }) => {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      margin: '0 -0.75rem',
      ...style
    }}>
      {children}
    </div>
  );
};

export const Col = ({ children, size = 12, sm = size, md = sm, lg = md, style = {} }) => {
  const baseStyle = {
    flex: `0 0 ${(size / 12) * 100}%`,
    maxWidth: `${(size / 12) * 100}%`,
    padding: '0 0.75rem',
    boxSizing: 'border-box',
  };

  return (
    <div style={{
      ...baseStyle,
      ...style,
      '@media (max-width: 576px)': {
        flex: `0 0 ${(sm / 12) * 100}%`,
        maxWidth: `${(sm / 12) * 100}%`,
      },
      '@media (min-width: 577px) and (max-width: 768px)': {
        flex: `0 0 ${(md / 12) * 100}%`,
        maxWidth: `${(md / 12) * 100}%`,
      },
      '@media (min-width: 769px)': {
        flex: `0 0 ${(lg / 12) * 100}%`,
        maxWidth: `${(lg / 12) * 100}%`,
      },
    }}>
      {children}
    </div>
  );
};

export const ResponsiveImage = ({ src, alt, style = {} }) => {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width: '100%',
        height: 'auto',
        maxWidth: '100%',
        ...style
      }}
      loading="lazy"
    />
  );
};