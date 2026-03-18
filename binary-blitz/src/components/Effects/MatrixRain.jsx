import React, { useEffect, useState, useMemo } from 'react';

const MatrixRain = () => {
  // Number of columns based on screen width
  const [columnCount, setColumnCount] = useState(30);
  
  // Characters to display in the rain
  const characters = '0123456789ABCDEF0123456789';
  
  // Update column count when window resizes
  useEffect(() => {
    const updateColumns = () => {
      // One column every ~30 pixels
      const count = Math.floor(window.innerWidth / 30);
      setColumnCount(count);
    };
    
    // Initial calculation
    updateColumns();
    
    // Listen for resize
    window.addEventListener('resize', updateColumns);
    
    // Cleanup
    return () => window.removeEventListener('resize', updateColumns);
  }, []);
  
  // Generate random character string for a column
  const generateColumn = (length = 20) => {
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
      result += '\n';
    }
    return result;
  };
  
  // Create column data (memoized for performance)
  const columns = useMemo(() => {
    return Array.from({ length: columnCount }, (_, index) => ({
      id: index,
      // Random horizontal position
      left: `${(index / columnCount) * 100}%`,
      // Random animation duration (5-15 seconds)
      duration: 5 + Math.random() * 10,
      // Random delay so columns don't all start together
      delay: Math.random() * 5,
      // Random character count
      chars: generateColumn(15 + Math.floor(Math.random() * 15))
    }));
  }, [columnCount]);
  
  return (
    <div 
      className="matrix-rain"
      aria-hidden="true" // Hide from screen readers (decorative)
    >
      {columns.map(column => (
        <div
          key={column.id}
          className="matrix-column"
          style={{
            left: column.left,
            animationDuration: `${column.duration}s`,
            animationDelay: `${column.delay}s`
          }}
        >
          {column.chars}
        </div>
      ))}
    </div>
  );
};

export default MatrixRain;
