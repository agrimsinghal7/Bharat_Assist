class VoiceSynthService {
  constructor() {
    self.synth = window.speechSynthesis || null;
    self.recognition = null;
    self.isListening = false;
    self.speechSupported = 'speechSynthesis' in window;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      self.recognition = new SpeechRecognition();
      self.recognition.continuous = false;
      self.recognition.interimResults = false;
      self.recognition.lang = 'en-IN';
    }
  }

  speakText(text, lang = 'en-IN', onEndCallback = null) {
    if (!self.synth) return;
    self.synth.cancel(); // Stop ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95; // Clear emergency tone rate
    utterance.pitch = 1.0;

    if (onEndCallback) {
      utterance.onend = onEndCallback;
    }

    self.synth.speak(utterance);
  }

  stopSpeech() {
    if (self.synth) {
      self.synth.cancel();
    }
  }

  startVoiceRecognition(onResultCallback, onErrorCallback) {
    if (!self.recognition) {
      if (onErrorCallback) onErrorCallback('Speech recognition browser API not supported. Use text or SOS button.');
      return;
    }

    self.isListening = true;

    self.recognition.onresult = (event) => {
      self.isListening = false;
      const transcript = event.results[0][0].transcript;
      if (onResultCallback) onResultCallback(transcript);
    };

    self.recognition.onerror = (event) => {
      self.isListening = false;
      if (onErrorCallback) onErrorCallback(event.error);
    };

    self.recognition.onend = () => {
      self.isListening = false;
    };

    try {
      self.recognition.start();
    } catch (e) {
      self.isListening = false;
    }
  }
}

export const voiceSynth = new VoiceSynthService();
