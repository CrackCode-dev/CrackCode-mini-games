// ==============================================
// TOAST COMPONENT
// ==============================================
// Notification popup for messages

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useGameStore from '../../stores/gameStore';

/**
 * Toast Component
 * 
 * Displays temporary notification messages
 */
const Toast = () => {
  const showToast = useGameStore(state => state.showToast);
  const toastType = useGameStore(state => state.toastType);
  
  // Get toast styling based on type
  const getToastClass = () => {
    switch (toastType) {
      case 'error':
        return 'toast-error';
      case 'success':
        return 'toast-success';
      default:
        return 'toast-info';
    }
  };
  
  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          className={`toast ${getToastClass()}`}
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          {showToast}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
