import React from 'react';
import './Card.css';

const Card = ({
  image,
  title = '',
  description = '',
  onPrimaryClick,
  primaryLabel = 'Watch video',
  onSecondaryClick,
  secondaryLabel = 'Learn more',
  onClose,
  showClose = false,
  selectable = false,
  selected = false,
  onSelect,
  className = ''
}) => {
  return (
    <div 
      className={`card-container ${selected ? 'card-selected' : ''} ${className}`}
      onClick={(e) => {
        if (selectable && onSelect) {
          onSelect();
        }
      }}
    >
      <div className="card-image-wrapper">
        {image && <img src={image} alt={title} className="card-image" />}
        
        {/* Hover overlay actions */}
        <div className="card-hover-overlay">
          {onPrimaryClick && (
            <button 
              className="card-primary-btn" 
              onClick={(e) => {
                e.stopPropagation();
                onPrimaryClick();
              }}
            >
              {primaryLabel}
            </button>
          )}
          {onSecondaryClick && (
            <button 
              className="card-secondary-btn"
              onClick={(e) => {
                e.stopPropagation();
                onSecondaryClick();
              }}
            >
              {secondaryLabel}
            </button>
          )}
        </div>

        {/* Close button */}
        {showClose && onClose && (
          <button 
            className="card-close-btn"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}

        {/* Selectable toggle indicator */}
        {selectable && (
          <div className="card-select-indicator">
             {selected && <div className="card-select-indicator-inner" />}
          </div>
        )}
      </div>
      
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {description && <p className="card-description">{description}</p>}
      </div>
    </div>
  );
};

export default Card;
