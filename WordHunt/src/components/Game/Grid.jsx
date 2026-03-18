// ==============================================
// GRID COMPONENT
// ==============================================
// The main game grid displaying all guess rows

import React from 'react';
import { motion } from 'framer-motion';
import useGameStore from '../../stores/gameStore';
import Cell from './Cell';

/**
 * Grid Component
 * 
 * Displays the grid of cells for guessing
 * Handles shake animation for invalid words
 */
const Grid = () => {
  // Get state from store
  const grid = useGameStore(state => state.grid);
  const currentRow = useGameStore(state => state.currentRow);
  const isRevealing = useGameStore(state => state.isRevealing);
  const shakingRow = useGameStore(state => state.shakingRow);
  
  if (!grid || grid.length === 0) return null;
  
  return (
    <div className="flex flex-col items-center gap-2">
      {grid.map((row, rowIndex) => {
        // Determine if this row has been submitted (has color states)
        const isSubmittedRow = rowIndex < currentRow || 
          (isRevealing && rowIndex === currentRow);
        
        return (
          <motion.div
            key={rowIndex}
            className="flex gap-2"
            animate={shakingRow === rowIndex ? {
              x: [-5, 5, -5, 5, -3, 3, 0],
            } : {}}
            transition={{ duration: 0.5 }}
          >
            {row.map((cell, colIndex) => (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                letter={cell.letter}
                state={cell.state}
                index={colIndex}
                isRevealing={isRevealing && rowIndex === currentRow}
                isActive={rowIndex === currentRow && !isRevealing}
              />
            ))}
          </motion.div>
        );
      })}
    </div>
  );
};

export default Grid;
