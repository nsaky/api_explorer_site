import React from 'react';
import { motion } from 'framer-motion';

const CyberButton = ({ 
  children, 
  onClick, 
  disabled, 
  variant = 'cyan', 
  className = '',
  icon: Icon
}) => {
  const variants = {
    lime: 'bg-cyber-lime/10 border-cyber-lime text-cyber-lime hover:bg-cyber-lime/20 shadow-[0_0_10px_rgba(190,242,100,0.2)]',
    cyan: 'bg-cyber-cyan/10 border-cyber-cyan text-cyber-cyan hover:bg-cyber-cyan/20 shadow-[0_0_10px_rgba(34,211,238,0.2)]',
    violet: 'bg-cyber-violet/10 border-cyber-violet text-cyber-violet hover:bg-cyber-violet/20 shadow-[0_0_10px_rgba(192,132,252,0.2)]',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: "0 0 15px currentColor" }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-2.5 rounded-lg border font-bold uppercase tracking-wider text-xs
        transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed
        flex items-center justify-center gap-2 overflow-hidden group
        ${variants[variant]} ${className}
      `}
    >
      <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </motion.button>
  );
};

export default CyberButton;
