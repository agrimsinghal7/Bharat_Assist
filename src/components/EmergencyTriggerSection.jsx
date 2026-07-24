import React, { useState } from 'react';
import { Mic, MicOff, AlertOctagon, Send, PhoneCall, HeartPulse, Car, Flame, ShieldAlert, Baby, Waves, Siren } from 'lucide-react';
import { voiceSynth } from '../services/voiceSynthService';
import { EMERGENCY_TYPES } from '../services/aiEmergencyEngine';

export default function EmergencyTriggerSection({ onTriggerEmergency, isListening, setIsListening }) {
  const [inputText, setInputText] = useState('');

  const handleVoiceInput = () => {
    if (isListening) {
      setIsListening(false);
      voiceSynth.stopSpeech();
      return;
    }

    setIsListening(true);
    voiceSynth.startVoiceRecognition(
      (transcript) => {
        setIsListening(false);
        setInputText(transcript);
        onTriggerEmergency(transcript);
      },
      (error) => {
        setIsListening(false);
        alert(`Voice Error: ${error}. Please type or tap SOS.`);
      }
    );
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onTriggerEmergency(inputText);
  };

  const handleChipClick = (typeObj) => {
    const textPrompt = `Emergency situation reported: ${typeObj.title}. Urgent assistance required!`;
    setInputText(textPrompt);
    onTriggerEmergency(textPrompt);
  };

  return (
    <div className="glass-card" style={{ padding: '24px', marginBottom: '20px', background: 'radial-gradient(circle at 50% 0%, rgba(255, 59, 92, 0.12) 0%, rgba(16, 23, 38, 0.85) 70%)' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
        
        {/* 1-Tap SOS Button */}
        <div>
          <button 
            className="sos-button"
            onClick={() => onTriggerEmergency('Emergency SOS Alert Activated! Medical & Police required.')}
            title="Press for instant emergency dispatch"
          >
            <AlertOctagon style={{ width: '40px', height: '40px', color: 'white' }} />
            <span>SOS</span>
          </button>
          <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-sub)', fontWeight: 600 }}>
            🚨 <span style={{ color: 'var(--primary-red)' }}>1-Tap Golden Hour Emergency Dispatch</span>
          </p>
        </div>

        {/* Hands-Free Voice Trigger */}
        <div style={{ width: '100%', maxWidth: '640px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
            <button
              onClick={handleVoiceInput}
              style={{
                background: isListening ? 'rgba(255, 59, 92, 0.2)' : 'rgba(0, 176, 255, 0.12)',
                border: isListening ? '2px solid var(--primary-red)' : '1px solid var(--primary-blue)',
                padding: '10px 20px',
                borderRadius: 'var(--radius-full)',
                color: isListening ? 'var(--primary-red)' : 'var(--primary-blue)',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: 'all 0.2s ease'
              }}
            >
              {isListening ? (
                <>
                  <MicOff style={{ width: '18px', height: '18px', animation: 'spin 2s linear infinite' }} />
                  <span>Listening... Speak Now</span>
                  <div className="voice-wave">
                    <span></span><span></span><span></span><span></span>
                  </div>
                </>
              ) : (
                <>
                  <Mic style={{ width: '18px', height: '18px' }} />
                  <span>Hands-Free Voice Trigger ("Help! My father collapsed")</span>
                </>
              )}
            </button>
          </div>

          {/* Text input prompt bar */}
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', gap: '8px', position: 'relative' }}>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Describe emergency in your language (e.g., 'Car accident near CP', 'Severe chest pain')..."
              style={{
                flex: 1,
                background: 'rgba(7, 10, 18, 0.7)',
                border: '1px solid var(--border-glass)',
                padding: '14px 18px',
                borderRadius: 'var(--radius-md)',
                color: 'white',
                fontSize: '0.95rem',
                outline: 'none'
              }}
            />
            <button type="submit" className="btn-emergency">
              <Send style={{ width: '18px', height: '18px' }} />
              <span>Analyze & Act</span>
            </button>
          </form>

          {/* Quick Category Chips */}
          <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
            {Object.values(EMERGENCY_TYPES).map(cat => (
              <button
                key={cat.id}
                onClick={() => handleChipClick(cat)}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: `1px solid ${cat.color}40`,
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = `${cat.color}20`}
                onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)'}
              >
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: cat.color }}></span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
