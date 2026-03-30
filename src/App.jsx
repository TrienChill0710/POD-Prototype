import React, { useState } from 'react';
import ChatBox from './components/ChatBox';
import MenuBar from './components/MenuBar';
import SlideBar from './components/SlideBar';
import UploadImage from './components/UploadImage';
import CharacterCard from './components/CharacterCard';
import ProgressBar from './components/ProgressBar';
import Option from './components/Option';
import Select from './components/Select';
import Card from './components/Card';

function App() {
  const [menuOpened, setMenuOpened] = useState(false);
  const [optionSelected, setOptionSelected] = useState(1);
  const [selectSelected, setSelectSelected] = useState(false);
  const [progress, setProgress] = useState(60);

  return (
    <div className="container" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <header className="premium-header">
        <h1>POD AI Component Library</h1>
        <p className="subtitle">Responsive, pixel-perfect implementations of Figma designs</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
        <section>
          <h2>1. Chat Box</h2>
          <ChatBox />
        </section>

        <section>
          <h2>2. Menu Bar</h2>
          <div style={{ position: 'relative', height: '140px', border: '1px solid #E3E7E8', borderRadius: '8px', overflow: 'hidden', padding: '16px' }}>
             <MenuBar 
               isOpen={menuOpened} 
               onToggle={() => setMenuOpened(!menuOpened)}
               title="Format Option"
             />
          </div>
        </section>

        <section>
          <h2>3. Slide Bar</h2>
          <SlideBar label="Opacity" value={45} min={0} max={100} />
        </section>

        <section>
          <h2>4. Upload Image</h2>
          <UploadImage />
        </section>

        <section>
          <h2>Character Card</h2>
          <div style={{ display: 'flex', gap: '16px' }}>
            <CharacterCard 
               selected={false}
               type="Empty"
            />
            <CharacterCard 
               selected={true}
               type="Filled"
            />
          </div>
        </section>

        <section>
          <h2>5. Progress Bar</h2>
          <ProgressBar progress={progress} label="Uploading..." />
          <button 
             onClick={() => setProgress(p => p >= 100 ? 0 : p + 20)} 
             style={{ marginTop: '10px', background: '#2CB6FF', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: '500' }}>
             Advance Progress
          </button>
        </section>

        <section>
          <h2>Option (Radio)</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Option 
              selected={optionSelected === 1} 
              onClick={() => setOptionSelected(1)} 
              label="Standard Shipping" 
              description="3-5 business days" 
            />
            <Option 
              selected={optionSelected === 2} 
              onClick={() => setOptionSelected(2)} 
              label="Express Delivery" 
              description="1-2 business days" 
            />
          </div>
        </section>

        <section>
          <h2>6. Select (Checkbox)</h2>
          <Select 
            selected={selectSelected} 
            onClick={() => setSelectSelected(!selectSelected)}
            label="Enable Notifications" 
            description="Receive updates via email"
            tags={[
               { label: 'Important', isBadge: true },
               { label: 'Updates', isBadge: false }
            ]}
          />
        </section>

        <section>
          <h2>7. Card</h2>
          <Card 
             title="Instructions for uploading artwork"
             description="Watch the video to follow each step, or read the detailed instructions in the Help Center."
             image="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2564&auto=format&fit=crop"
             onPrimaryClick={() => alert('Watch video')}
             onSecondaryClick={() => alert('Learn more')}
             showClose={true}
             onClose={() => alert('Closed')}
             selectable={true}
             selected={optionSelected === 3}
             onSelect={() => setOptionSelected(3)}
          />
        </section>
      </div>
    </div>
  );
}

export default App;
