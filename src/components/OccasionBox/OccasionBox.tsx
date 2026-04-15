import React from 'react';
import { motion } from 'framer-motion';
import './OccasionBox.css';

type OccasionBoxProps = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
};

const OccasionBox: React.FC<OccasionBoxProps> = ({ label, selected, disabled, onClick }) => {
  return (
    <motion.button
      type="button"
      className={selected ? 'occasion-box occasion-box-selected' : 'occasion-box'}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      onClick={onClick}
    >
      {label}
    </motion.button>
  );
};

export default OccasionBox;

