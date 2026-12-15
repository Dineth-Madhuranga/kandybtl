import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';

const PageTransition = ({ children }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Brand sweep overlay */}
        <motion.div
          className="fixed inset-0 z-[9999] bg-brand pointer-events-none"
          initial={{ scaleY: 1, transformOrigin: 'bottom' }}
          animate={{ scaleY: 0, transformOrigin: 'top' }}
          exit={{ scaleY: 1, transformOrigin: 'bottom' }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        />

        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default PageTransition;
