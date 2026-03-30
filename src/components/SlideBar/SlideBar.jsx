import React, { useState, useEffect } from 'react';
import './SlideBar.css';

const SlideBar = ({
  min = 0,
  max = 7,
  step = 1,
  value,
  defaultValue = 0,
  onChange,
  className = '',
  showLabel = true,
}) => {
  const [internalValue, setInternalValue] = useState(value !== undefined ? value : defaultValue);

  // Sync internal value if controlled value changes
  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const handleChange = (e) => {
    const newValue = Number(e.target.value);
    setInternalValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  // Calculate percentage for the custom progress background
  const percentage = ((internalValue - min) / (max - min)) * 100;

  return (
    <div className={`slidebar-container ${className}`}>
      <div className="slidebar-input-wrapper">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={internalValue}
          onChange={handleChange}
          className="slidebar-input"
          style={{ '--progress': `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="slidebar-label">{internalValue}</span>
      )}
    </div>
  );
};

export default SlideBar;
