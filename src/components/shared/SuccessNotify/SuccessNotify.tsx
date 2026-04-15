import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import CheckIcon from '../CheckIcon/CheckIcon';
import './SuccessNotify.css';

type SuccessNotifyProps = {
  message: string;
  visible: boolean;
  onClose: () => void;
  duration?: number;
};

const SuccessNotify = ({ message, visible, onClose, duration = 2500 }: SuccessNotifyProps) => {
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [visible, duration, onClose]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="success-notify"
        >
          <div className="success-notify-icon" aria-hidden="true">
            <CheckIcon />
          </div>
          <span className="success-notify-message">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SuccessNotify;
