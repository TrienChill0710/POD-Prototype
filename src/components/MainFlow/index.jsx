import React, { useState, useRef } from 'react';
import {
  ChevronLeft,
  Upload,
  X,
  Check,
  Sparkles
} from 'lucide-react';
import CreateCampaign from '../CreateCampaign.jsx';
import CampaignDashboard from '../CampaignDashboard.jsx';

/* ─── Upload icon SVG (gallery placeholder, same palette as Figma) ─── */
const GalleryIcon = () => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="12" fill="#DEF0FF"/>
    <path d="M18 60L36 42L50 56L64 44L82 62V74C82 77.314 79.314 80 76 80H24C20.686 80 18 77.314 18 74V60Z" fill="#B3D4FF"/>
    <rect x="60" y="20" width="28" height="28" rx="14" fill="#0096ED"/>
    <path d="M74 27V41M67 34H81" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="36" cy="36" r="8" fill="#DEF0FF" stroke="#B3D4FF" strokeWidth="1.5"/>
  </svg>
);

/* ─── Check icon for file rules ─── */
const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 8L6.5 11.5L13 5" stroke="#0096ED" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

/* ─── Upload arrow icon ─── */
const UploadArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 10V3M8 3L5 6M8 3L11 6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M3 13H13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

/* ─── Mockup browser Monitor ─── */
const SkeletonOptions = () => (
  <div className="ua-skeleton-col">
    {/* Option 1 — layout_4TPPPT: Title bar + 3 chips (layout_CSWU2N 48×48) */}
    <div className="ua-sk-option-group">
      <div className="ua-sk ua-sk--title-bar" />
      <div className="ua-sk-options-row">
        <div className="ua-sk ua-sk--box" />
        <div className="ua-sk ua-sk--box" />
        <div className="ua-sk ua-sk--box" />
      </div>
    </div>
    {/* Option 2 — Title bar + 2 chips */}
    <div className="ua-sk-option-group">
      <div className="ua-sk ua-sk--title-bar" />
      <div className="ua-sk-options-row">
        <div className="ua-sk ua-sk--box" />
        <div className="ua-sk ua-sk--box" />
      </div>
    </div>
    {/* Option 3 — Title bar + input field (layout_3PNGEK: fill × 36px) */}
    <div className="ua-sk-option-group">
      <div className="ua-sk ua-sk--title-bar" />
      <div className="ua-sk ua-sk--input" />
    </div>
    {/* Option 4 — Title bar + input field */}
    <div className="ua-sk-option-group">
      <div className="ua-sk ua-sk--title-bar" />
      <div className="ua-sk ua-sk--input" />
    </div>
  </div>
);

const MonitorPreview = ({ artworkUrl }) => (
  <div className="ua-monitor">
    {/* Browser bar — layout_Q3WBZ5: row, gap:6, padding:12 16 */}
    <div className="ua-monitor-bar">
      <span className="ua-dot" />
      <span className="ua-dot" />
      <span className="ua-dot" />
    </div>
    {/* Product Detail — layout_3Y62FM: column, alignItems:center, padding:60px */}
    <div className="ua-monitor-body">
      {artworkUrl ? (
        <div className="ua-product-live">
          {/* Image — layout_4XDOR9: 260×260, bg #F7F8F8, radius 12px */}
          <div className="ua-product-img-live">
            <img src={artworkUrl} alt="Product preview" />
          </div>
          <SkeletonOptions />
          {/* Frame 513988: gradient overlay — absolute x=273, y=204, w=362, h=124 */}
          <div className="ua-monitor-gradient" />
        </div>
      ) : (
        <div className="ua-product-skeleton">
          {/* Image placeholder — 260×260 */}
          <div className="ua-product-img-placeholder" />
          <SkeletonOptions />
          {/* Frame 513988: gradient overlay */}
          <div className="ua-monitor-gradient" />
        </div>
      )}
    </div>
  </div>
);

const MainFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [artworkUrl, setArtworkUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const processFile = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setArtworkUrl(url);
  };

  const handleFileChange = (e) => processFile(e.target.files[0]);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files[0]);
  };

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = () => setIsDragging(false);

  const removeArtwork = () => setArtworkUrl(null);

  /* ── Header (48px, matches Figma) ── */
  const Header = () => (
    <header className="ua-header">
      {/* Left */}
      <div className="ua-header-left">
        <button className="ua-back-btn" onClick={prevStep} aria-label="Back">
          <ChevronLeft size={18} strokeWidth={2} />
        </button>
        <div className="ua-header-divider" />
        <span className="ua-header-title">New campaign</span>
      </div>

      {/* Center stepper */}
      <nav className="ua-stepper">
        {[
          { n: '1.', label: 'Upload artwork', idx: 1 },
          { n: '2.', label: 'Create options', idx: 2 },
          { n: '3.', label: 'Review layout', idx: 3 },
          { n: '4.', label: 'Select product', idx: 4 },
        ].map((s, i, arr) => (
          <React.Fragment key={s.idx}>
            <div className={`ua-step${currentStep === s.idx ? ' ua-step--active' : ''}${currentStep > s.idx ? ' ua-step--done' : ''}`}>
              <span className="ua-step-num">{s.n}</span>
              <span className="ua-step-label">{s.label}</span>
            </div>
            {i < arr.length - 1 && (
              <div className="ua-step-sep">
                <svg width="16" height="6" viewBox="0 0 16 6" fill="none">
                  <path d="M1 3H15M10 1L15 3L10 5" stroke="#CDD2D4" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Right: Continue */}
      <div className="ua-header-right">
        <button
          className={`ua-continue-btn${artworkUrl ? '' : ' ua-continue-btn--disabled'}`}
          onClick={artworkUrl ? nextStep : undefined}
          disabled={!artworkUrl}
        >
          Continue
        </button>
      </div>
    </header>
  );

  return (
    <div className="ua-root">
      {currentStep !== 0 && <Header />}

      {/* ── Step 0: Dashboard ── */}
      {currentStep === 0 && (
        <>
          <CampaignDashboard />
          <CreateCampaign onNextStep={nextStep} />
        </>
      )}

      {/* ── Step 1: Upload Artwork ── */}
      {currentStep === 1 && (
        <div className="ua-body" style={{ background: '#F7F8F8' }}>
          {/* Left panel */}
          <div className="ua-panel-left" style={{ background: '#FFFFFF', borderRight: '1px solid #E3E7E8' }}>
            <div className="ua-content">
              {/* Title block */}
              <div className="ua-title-block">
                <h1 className="ua-heading">
                  Start creating your campaign by uploading your artwork
                </h1>
                <p className="ua-subtext">
                  AI will analyze the parts of your artwork to help you create a personalized campaign
                </p>
              </div>

              {/* Upload block */}
              <div className="ua-upload-block">
                {!artworkUrl ? (
                  <div
                    className={`ua-dropzone${isDragging ? ' ua-dropzone--drag' : ''}`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={e => e.key === 'Enter' && fileInputRef.current?.click()}
                  >
                    <GalleryIcon />
                    <div className="ua-dropzone-actions">
                      <label className="ua-upload-btn" onClick={e => e.stopPropagation()}>
                        <UploadArrowIcon />
                        Upload artwork
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/png,image/jpg,image/jpeg"
                          style={{ display: 'none' }}
                          onChange={handleFileChange}
                        />
                      </label>
                      <span className="ua-drop-hint">or drop your artwork here</span>
                    </div>
                  </div>
                ) : (
                  <div className="ua-dropzone ua-dropzone--uploaded">
                    <div className="ua-artwork-preview">
                      <img src={artworkUrl} alt="Uploaded artwork" className="ua-artwork-img" />
                      <button className="ua-remove-btn" onClick={removeArtwork} title="Remove artwork">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="ua-dropzone-actions">
                      <label className="ua-upload-btn">
                        <UploadArrowIcon />
                        Replace artwork
                        <input
                          type="file"
                          accept="image/png,image/jpg,image/jpeg"
                          style={{ display: 'none' }}
                          onChange={handleFileChange}
                        />
                      </label>
                      <span className="ua-drop-hint">or drop your artwork here</span>
                    </div>
                  </div>
                )}

                {/* File rules */}
                <div className="ua-rules">
                  <div className="ua-rule-item">
                    <CheckIcon />
                    <span>Accepted formats: PNG, JPG, JPEG</span>
                  </div>
                  <div className="ua-rule-item">
                    <CheckIcon />
                    <span>Maximum file: 20MB</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Illustration */}
          <div className="ua-panel-right">
            {/* Blurred color blobs */}
            <div className="ua-blob ua-blob--purple" />
            <div className="ua-blob ua-blob--violet" />
            <div className="ua-blob ua-blob--lavender" />
            <div className="ua-blob ua-blob--blue" />
            <div className="ua-blob ua-blob--sky" />
            {/* Monitor */}
            <MonitorPreview artworkUrl={artworkUrl} />
          </div>
        </div>
      )}

      {/* ── Steps 2-4 placeholder ── */}
      {currentStep === 2 && (
        <div className="ua-placeholder-step">
          <h2>Create Options</h2>
          <p>Build your campaign options here.</p>
          <button className="ua-continue-btn" onClick={nextStep} style={{ marginTop: 32 }}>Continue</button>
        </div>
      )}
      {currentStep === 3 && (
        <div className="ua-placeholder-step">
          <h2>Review Layout</h2>
          <p>Preview and adjust your design layout.</p>
          <button className="ua-continue-btn" onClick={nextStep} style={{ marginTop: 32 }}>Continue</button>
        </div>
      )}
      {currentStep === 4 && (
        <div className="ua-placeholder-step">
          <h2>Select Product Base</h2>
          <p>Pick the perfect base product for your campaign.</p>
          <button className="ua-continue-btn" onClick={() => alert('Flow completed!')} style={{ marginTop: 32 }}>Finish</button>
        </div>
      )}
    </div>
  );
};

export default MainFlow;
