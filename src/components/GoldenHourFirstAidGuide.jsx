import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause, ChevronRight, ShieldCheck, Heart, Flame, Bandage, Wind } from 'lucide-react';
import { voiceSynth } from '../services/voiceSynthService';

const FIRST_AID_MODULES = [
  {
    id: 'CPR',
    title: 'CPR / Adult Cardiac Arrest',
    icon: Heart,
    color: '#ff3b5c',
    steps: [
      "Step 1: Check responsiveness. Tap shoulder firmly and shout 'Are you okay?'",
      "Step 2: Place victim flat on hard surface. Call 108 ambulance immediately.",
      "Step 3: Place heel of hand on center of chest. Interlock other hand on top.",
      "Step 4: Push hard and fast at rate of 100 to 120 compressions per minute to beat of 'Stayin Alive'."
    ]
  },
  {
    id: 'BLEEDING',
    title: 'Severe Bleeding & Hemorrhage Control',
    icon: Bandage,
    color: '#ff9f1c',
    steps: [
      "Step 1: Apply direct pressure over wound with clean cloth or sterile bandage.",
      "Step 2: Maintain firm, continuous pressure for at least 10 minutes without lifting cloth.",
      "Step 3: Elevate injured limb above heart level if no bone fracture is suspected.",
      "Step 4: If bleeding soaks through cloth, add more layers on top. Do not remove base layer."
    ]
  },
  {
    id: 'BURNS',
    title: 'Thermal & Fire Burn Management',
    icon: Flame,
    color: '#ff5252',
    steps: [
      "Step 1: Cool burn immediately under cool running tap water for 10 to 20 minutes.",
      "Step 2: Do NOT apply ice, toothpaste, butter, or oil to burn area.",
      "Step 3: Remove tight clothing or rings before swelling occurs around burn.",
      "Step 4: Cover loosely with sterile non-stick bandage or clean plastic wrap."
    ]
  },
  {
    id: 'PANIC',
    title: 'Panic & Trauma Breathing Control',
    icon: Wind,
    color: '#00b0ff',
    steps: [
      "Step 1: Sit upright in comfortable position. Unbutton tight collar.",
      "Step 2: Inhale slowly through nose for 4 seconds.",
      "Step 3: Hold breath gently for 4 seconds.",
      "Step 4: Exhale completely through mouth for 6 seconds. Repeat 5 times."
    ]
  }
];

export default function GoldenHourFirstAidGuide({ currentLang }) {
  const [selectedModule, setSelectedModule] = useState(FIRST_AID_MODULES[0]);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handlePlayStepAudio = (text) => {
    setIsPlayingAudio(true);
    voiceSynth.speakText(text, currentLang, () => {
      setIsPlayingAudio(false);
    });
  };

  const handleStopAudio = () => {
    setIsPlayingAudio(false);
    voiceSynth.stopSpeech();
  };

  return (
    <div className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldCheck style={{ color: 'var(--primary-blue)', width: '18px', height: '18px' }} />
          <span>Golden Hour Voice-Guided First-Aid Protocols</span>
        </h3>

        {isPlayingAudio ? (
          <button onClick={handleStopAudio} className="btn-glass" style={{ padding: '6px 12px', fontSize: '0.78rem', color: 'var(--primary-red)' }}>
            <VolumeX style={{ width: '14px', height: '14px' }} /> Stop Voice
          </button>
        ) : (
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Hands-Free TTS Audio Enabled</span>
        )}
      </div>

      {/* Module Selector Tabs */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '14px' }}>
        {FIRST_AID_MODULES.map(mod => {
          const IconComp = mod.icon;
          const isSelected = selectedModule.id === mod.id;
          return (
            <button
              key={mod.id}
              onClick={() => {
                setSelectedModule(mod);
                setActiveStepIndex(0);
                handleStopAudio();
              }}
              style={{
                background: isSelected ? `${mod.color}20` : 'rgba(255, 255, 255, 0.04)',
                border: isSelected ? `1px solid ${mod.color}` : '1px solid var(--border-glass)',
                color: isSelected ? 'white' : 'var(--text-muted)',
                padding: '8px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                whiteSpace: 'nowrap'
              }}
            >
              <IconComp style={{ color: mod.color, width: '14px', height: '14px' }} />
              <span>{mod.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Details */}
      <div style={{ background: 'rgba(7, 10, 18, 0.6)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h4 style={{ fontSize: '0.95rem', color: selectedModule.color, margin: 0, fontWeight: 700 }}>
            {selectedModule.title} (Step {activeStepIndex + 1} of {selectedModule.steps.length})
          </h4>

          <button
            onClick={() => handlePlayStepAudio(selectedModule.steps[activeStepIndex])}
            className="btn-emergency"
            style={{ padding: '6px 14px', fontSize: '0.78rem', background: selectedModule.color }}
          >
            <Volume2 style={{ width: '14px', height: '14px' }} />
            <span>Read Step Out Loud</span>
          </button>
        </div>

        <p style={{ fontSize: '0.95rem', color: 'white', lineHeight: '1.6', marginBottom: '16px', fontWeight: 500 }}>
          {selectedModule.steps[activeStepIndex]}
        </p>

        {/* Step Navigation Dots */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {selectedModule.steps.map((_, idx) => (
              <div 
                key={idx}
                onClick={() => setActiveStepIndex(idx)}
                style={{
                  width: idx === activeStepIndex ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: idx === activeStepIndex ? selectedModule.color : 'rgba(255, 255, 255, 0.15)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              />
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              disabled={activeStepIndex === 0}
              onClick={() => setActiveStepIndex(prev => Math.max(0, prev - 1))}
              className="btn-glass"
              style={{ padding: '6px 12px', fontSize: '0.78rem', opacity: activeStepIndex === 0 ? 0.4 : 1 }}
            >
              Previous
            </button>
            <button
              disabled={activeStepIndex === selectedModule.steps.length - 1}
              onClick={() => setActiveStepIndex(prev => Math.min(selectedModule.steps.length - 1, prev + 1))}
              className="btn-glass"
              style={{ padding: '6px 12px', fontSize: '0.78rem', opacity: activeStepIndex === selectedModule.steps.length - 1 ? 0.4 : 1 }}
            >
              <span>Next</span> <ChevronRight style={{ width: '14px', height: '14px' }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
