import React from 'react';
import { Sparkles, X } from 'lucide-react';

const CreateCampaign = ({ onNextStep }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <div className="popup-header">
          <h2 className="popup-title">
            New feature: AI-Personalized Campaign
            <Sparkles size={24} color="#0085FF" className="ai-sparkle-icon" style={{ marginLeft: '6px' }} />
          </h2>
          <button className="popup-close" aria-label="Close popup">
            <X size={20} />
          </button>
        </div>
        <div className="popup-body">
          <p className="popup-description">
            Drastically cut down the time to create personalized campaigns with AI. What are you waiting for? Try it now!
          </p>
          <div className="popup-illustration">
            <img 
              src="/assets/popup_illustration.png" 
              alt="AI-Personalized Campaign Illustration" 
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = '/assets/Popup giới thiệu new feature.png';
              }} 
            />
          </div>
        </div>
        <div className="popup-footer">
          <button className="btn btn-subtle" onClick={() => console.log('Dismissed')}>
            No, thanks
          </button>
          <button className="btn btn-primary" onClick={onNextStep}>
            Try it now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCampaign;
