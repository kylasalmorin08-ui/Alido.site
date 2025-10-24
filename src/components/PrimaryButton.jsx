import React from 'react';
import './PrimaryButton.css';

const PrimaryButton = ({ label, onClick, type = "primary" }) => {
  return (
    <button 
      className={`btn ${type}`} 
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default PrimaryButton;