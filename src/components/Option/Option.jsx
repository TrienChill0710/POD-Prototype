import React from 'react';
import './Option.css';

const Option = ({
  selected = false,
  label = 'Option Label',
  description = 'Option description text',
  onClick,
  className = '',
}) => {
  return (
    <div
      className={`option-container ${selected ? 'option-selected' : 'option-default'} ${className}`}
      onClick={onClick}
      role="radio"
      aria-checked={selected}
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="option-radio-indicator">
        {selected && <div className="option-radio-inner" />}
      </div>
      
      <div className="option-text-wrap">
        {label && <div className="option-label">{label}</div>}
        {description && <div className="option-description">{description}</div>}
      </div>
    </div>
  );
};

export default Option;
