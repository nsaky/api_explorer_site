import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, accentColor = 'cyan', className = '', style = {} }) => {
  const accentColors = {
    lime: 'hover:shadow-[0_0_20px_-5px_#bef264] hover:border-[#bef264]/50',
    cyan: 'hover:shadow-[0_0_20px_-5px_#22d3ee] hover:border-[#22d3ee]/50',
    violet: 'hover:shadow-[0_0_20px_-5px_#c084fc] hover:border-[#c084fc]/50',
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -5 }}
      style={style}
      className={`glass-card transition-all duration-300 ${accentColors[accentColor]} ${className}`}
    >
      <div className="relative z-10 p-6 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;
