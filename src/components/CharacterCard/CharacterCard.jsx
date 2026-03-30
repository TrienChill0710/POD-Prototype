import React, { useState } from 'react';
import { PawPrint, Check, ChevronDown } from 'lucide-react';
import SlideBar from '../SlideBar/SlideBar';
import './CharacterCard.css';

const CharacterCard = ({
  icon: Icon = PawPrint,
  title = 'Pets',
  minVal = 0,
  maxVal = 7,
  defaultVal = 0,
  options = ['Neutral', 'Male', 'Female'],
  selectedOptions = ['Neutral', 'Male'],
  state = 'default', // 'default', 'selected', 'disabled'
  onToggle,
  onSliderChange,
  className = ''
}) => {
  const isSelected = state === 'selected';
  const isDisabled = state === 'disabled';

  return (
    <div className={`character-card character-card-${state} ${className}`}>
      {/* Top Row: Checkbox + Name + Input */}
      <div className="character-card-row character-card-row-top">
        <div className="character-card-left">
          <div 
            className={`character-checkbox ${isSelected ? 'checked' : ''} ${isDisabled ? 'disabled' : ''}`}
            onClick={() => !isDisabled && onToggle && onToggle()}
            role="checkbox"
            aria-checked={isSelected}
            tabIndex={isDisabled ? -1 : 0}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !isDisabled && onToggle) {
                e.preventDefault();
                onToggle();
              }
            }}
          >
            {isSelected && <Check size={12} strokeWidth={3} className="check-icon" />}
          </div>
          <div className="character-name">
            <Icon size={20} className="character-icon" />
            <span className="character-title">{title}</span>
          </div>
        </div>

        <div className="character-card-right">
          <div className={`character-input-wrapper ${isDisabled ? 'disabled' : ''}`} tabIndex={isDisabled ? -1 : 0}>
            {isDisabled || !isSelected ? (
              <span className="character-input-placeholder">Select options</span>
            ) : (
              <div className="character-tags">
                {selectedOptions.map((opt, i) => (
                  <span key={i} className="character-tag badge">
                    {opt}
                  </span>
                ))}
                {(maxVal - selectedOptions.length) > 0 && Array.from({ length: 3 }).map((_, i) => (
                  <span key={`ph-${i}`} className="character-tag placeholder">
                    Tag
                  </span>
                ))}
              </div>
            )}
            <ChevronDown size={16} className="chevron-icon" />
          </div>
        </div>
      </div>

      {/* Bottom Row: Checkbox Placeholder + Description + Slider */}
      <div className="character-card-row character-card-row-bottom">
        <div className="character-card-left">
          {/* Hidden checkbox for alignment */}
          <div className="character-checkbox hidden" />
          <span className="character-desc">Max they can add for each character</span>
        </div>

        <div className="character-card-right">
          <div className={`character-slider-wrapper ${isDisabled ? 'disabled' : ''}`}>
             <SlideBar 
                min={minVal} 
                max={maxVal} 
                value={defaultVal} 
                onChange={onSliderChange} 
                showLabel={true} 
                className={isDisabled ? 'disabled-slider' : ''}
              />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
