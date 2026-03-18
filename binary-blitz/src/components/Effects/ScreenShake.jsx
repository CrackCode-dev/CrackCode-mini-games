import React from 'react';
import { motion } from 'framer-motion';

/**
isShaking - Whether to shake
children - Content to wrap
className - Additional CSS classes
 */
const ScreenShake = ({ 
  isShaking = false, 
  children, 
  className = '' 
}) => {
  // Shake animation keyframes
  const shakeVariants = {
    // Normal state
    idle: {
      x: 0,
      rotate: 0
    },
    // Shaking state - rapid left/right movement
    shake: {
      x: [-5, 5, -5, 5, -3, 3, -2, 2, 0],
      rotate: [-1, 1, -1, 1, 0],
      transition: {
        duration: 0.5,
        ease: 'easeInOut'
      }
    }
  };
  
  return (
    <motion.div
      className={className}
      variants={shakeVariants}
      animate={isShaking ? 'shake' : 'idle'}
    >
      {children}
    </motion.div>
  );
};

export default ScreenShake;
