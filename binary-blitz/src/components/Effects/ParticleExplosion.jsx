//Use to answerr correct answers
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const generateParticle = (index) => {
  // Random angle for direction (in radians)
  const angle = (Math.PI * 2 * index) / 12 + Math.random() * 0.5;
  
  // Random distance to travel
  const distance = 50 + Math.random() * 100;
  
  // Calculate end position
  const tx = Math.cos(angle) * distance;
  const ty = Math.sin(angle) * distance;
  
  // Random color from our neon palette
  const colors = [
    '#00d4ff', // Cyan
    '#ff00ff', // Pink
    '#00ff88', // Green
    '#ffff00', // Yellow
    '#ff8800', // Orange
  ];
  const color = colors[Math.floor(Math.random() * colors.length)];
  
  // Random size
  const size = 4 + Math.random() * 8;
  
  return {
    id: index,
    color,
    size,
    tx,
    ty,
    duration: 0.5 + Math.random() * 0.3
  };
};

/**
 trigger - When true, shows particles
 count - Number of particles (default 12)
 x - Horizontal position (CSS value)
 y - Vertical position (CSS value)
 */
const ParticleExplosion = ({ 
  trigger = false, 
  count = 12,
  x = '50%',
  y = '50%'
}) => {
  // State to hold current particles
  const [particles, setParticles] = useState([]);
  
  // Generate new particles when triggered
  useEffect(() => {
    if (trigger) {
      // Create array of particles
      const newParticles = Array.from(
        { length: count }, 
        (_, i) => generateParticle(i)
      );
      setParticles(newParticles);
      
      // Clear particles after animation completes
      const timeout = setTimeout(() => {
        setParticles([]);
      }, 1000);
      
      return () => clearTimeout(timeout);
    }
  }, [trigger, count]);
  
  return (
    <div 
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
    >
      <AnimatePresence>
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              backgroundColor: particle.color,
              boxShadow: `0 0 ${particle.size}px ${particle.color}`,
              // Center the particle
              marginLeft: -particle.size / 2,
              marginTop: -particle.size / 2
            }}
            // Animation
            initial={{ 
              scale: 0, 
              opacity: 1,
              x: 0,
              y: 0
            }}
            animate={{ 
              scale: [0, 1.5, 1],
              opacity: [1, 1, 0],
              x: particle.tx,
              y: particle.ty
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: particle.duration,
              ease: 'easeOut'
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ParticleExplosion;
