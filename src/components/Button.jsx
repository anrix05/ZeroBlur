import React from 'react';

const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyles = 'nb-button nb-border nb-shadow-sm';
  
  const variants = {
    primary: 'bg-charcoal text-white',
    secondary: 'bg-sage text-black',
    accent: 'bg-yellow text-black',
    ghost: 'bg-transparent text-black',
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
