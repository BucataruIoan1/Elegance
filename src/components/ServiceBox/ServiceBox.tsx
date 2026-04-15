import React from 'react';
import { motion } from 'framer-motion';
import './ServiceBox.css';

type ServiceBoxProps = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
};

const ServiceBox: React.FC<ServiceBoxProps> = ({ label, selected, disabled, onClick }) => {
  return (
    <motion.button
      type="button"
      className={selected ? 'service-box service-box-selected' : 'service-box'}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      onClick={onClick}
    >
      {label}
    </motion.button>
  );
};

export default ServiceBox;

