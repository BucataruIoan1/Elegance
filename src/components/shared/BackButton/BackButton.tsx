import React from 'react';
import { useNavigate } from 'react-router-dom';
import './BackButton.css';

type BackButtonProps = {
  to?: string;
  onClick?: () => void;
  label?: string;
  className?: string;
};

const BackButton: React.FC<BackButtonProps> = ({ to = '/', onClick, label = 'Înapoi', className }) => {
  const navigate = useNavigate();

  const handleClick = React.useCallback(() => {
    if (onClick) {
      onClick();
      return;
    }

    navigate(to);
  }, [navigate, onClick, to]);

  return (
    <button type="button" className={className ? `back-button ${className}` : 'back-button'} onClick={handleClick}>
      {label}
    </button>
  );
};

export default BackButton;
