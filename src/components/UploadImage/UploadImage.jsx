import React, { useState } from 'react';
import { Upload, LoaderCircle } from 'lucide-react';
import './UploadImage.css';

const UploadImage = ({
  state = 'default',
  imageSrc = null,
  onUploadClick,
  className = '',
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Determine current active state based on props and hover
  let currentState = state;
  if (state === 'default' && isHovered) {
    currentState = 'hover';
  } else if (state === 'no-image' && isHovered) {
    currentState = 'hover';
  }

  return (
    <div
      className={`upload-image-container state-${currentState} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onUploadClick}
      role="button"
      tabIndex={0}
      {...props}
    >
      <div className="upload-image-content">
        {(currentState === 'default' || currentState === 'hover') && imageSrc && (
          <img src={imageSrc} alt="Uploaded preview" className="upload-image" />
        )}

        {(currentState === 'no-image' || !imageSrc) && currentState !== 'loading' && currentState !== 'hover' && (
          <div className="upload-image-placeholder">
            {/* You can replace this with a default image/pattern if needed */}
          </div>
        )}

        {currentState === 'hover' && (
          <div className="upload-image-overlay hover-overlay">
            <Upload className="upload-icon" size={14} />
          </div>
        )}

        {currentState === 'loading' && (
          <>
            {imageSrc && <img src={imageSrc} alt="Uploading..." className="upload-image blurred" />}
            <div className="upload-image-overlay loading-overlay">
              <LoaderCircle className="spinner-icon" size={16} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UploadImage;
