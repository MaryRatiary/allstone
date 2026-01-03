import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  onClick,
  disabled = false
}: ButtonProps) {
  const baseStyles = 'relative overflow-hidden transition-all duration-500 tracking-wide cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:shadow-[0_8px_30px_rgba(201,169,97,0.25)] hover:scale-[1.02]',
    secondary: 'bg-white text-foreground border-2 border-border hover:border-primary hover:bg-secondary/50',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground backdrop-blur-sm'
  };
  
  const sizes = {
    sm: 'px-6 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-10 py-4 text-base'
  };

  return (
    <motion.button
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} rounded-full`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="relative z-10 font-['Montserrat',sans-serif]">{children}</span>
      {variant === 'primary' && !disabled && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.7 }}
        />
      )}
    </motion.button>
  );
}