import React from 'react';
import './Select.css';

const Select = ({
  selected = false,
  label = '',
  description = '',
  tags = [],
  onClick = () => {},
  className = ''
}) => {
  return (
    <div 
      className={`select-container ${selected ? 'select-selected' : 'select-default'} ${className}`}
      onClick={onClick}
      role="checkbox"
      aria-checked={selected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="select-header">
        <div className={`select-checkbox ${selected ? 'select-checkbox-checked' : ''}`}>
          {selected && (
            <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 4L4 7L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        <div className="select-text-wrap">
          <div className={`select-label ${selected ? 'select-label-bold' : ''}`}>{label}</div>
          {description && <div className="select-description">{description}</div>}
        </div>
      </div>

      {tags && tags.length > 0 && (
        <div className="select-input-container">
          <div className="select-input-tags">
            {tags.map((tag, index) => (
              tag.isBadge ? (
                <div key={index} className="select-badge">
                  {tag.label}
                </div>
              ) : (
                <div key={index} className="select-tag">
                  {tag.label}
                  <button type="button" className="select-tag-remove" aria-label="Remove tag">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 9L9 1M1 1L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </div>
              )
            ))}
          </div>
          <div className="select-input-icon">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6L8 10L12 6" stroke="#363F44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default Select;
