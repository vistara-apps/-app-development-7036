import React from 'react';

const Card = ({ children, className = '', variant = 'default' }) => {
  const baseClasses = 'rounded-lg shadow-card transition-all duration-200';
  
  const variants = {
    default: 'bg-surface border border-surface',
    transparent: 'bg-surface/50 border border-surface/50 backdrop-blur-sm',
  };

  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;