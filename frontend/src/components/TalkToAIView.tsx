import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  MoreVertical, 
  Play, 
  Briefcase, 
  MessageCircle, 
  Mic, 
  Keyboard, 
  Send, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  X
} from 'lucide-react';
import { teacherPhoto } from '../assets/people';
import './PracticeViews.css';
import { ScreenId } from '../types';

interface TalkToAIViewProps {
  onBack: () => void;
  onNavigate?: (screen: ScreenId) => void;
}

export const TalkToAIView: React.FC<TalkToAIViewProps> = ({ onBack, onNavigate }) => {
  const [partnerMessage, setPartnerMessage] = useState(
    "Hi! I’m your AI speaking partner. Shall we practice a workplace conversation today?"
  );
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [showKeyboardInput, setShowKeyboardInput] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  const [conversationHistory, setConversationHistory] = useState<Array<{ role: 'ai' | 'user'; text: string }>>([
    { role: 'ai', text: "Hi! I’m your AI speaking partner. Shall we practice a workplace conversation today?" }
  ]);

  // Read Elena's message using speech synthesis
  const speakMessage = (text: string) => {
    if (!isAudioEnabled) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.95;
      utterance.pitch = 1.05;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  // Speak welcome message on load
  useEffect(() => {
    const timer = setTimeout(() => {
      speakMessage(partnerMessage);
    }, 400);
    return () => {
      clearTimeout(timer);
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Handle choice of suggestion
  const handleSelectOption = (optionText: string) => {
    setConversationHistory(prev => [...prev, { role: 'user', text: optionText }]);
    
    let aiReply = "";
    if (optionText.includes("Yes, let’s start")) {
      aiReply = "Awesome! Let's begin. Imagine we are in a morning project standup. Could you share what you worked on yesterday and what your priority is for today?";
    } else if (optionText.includes("interviews")) {
      aiReply = "Great choice! Interview practice is essential. Let's start with a classic: 'Could you tell me a little bit about yourself and your background?'";
    } else if (optionText.includes("daily life")) {
      aiReply = "I'd love that! What did you do this weekend, or is there a hobby you've been enjoying lately?";
    } else {
      aiReply = `That sounds great! Tell me more about that, or feel free to ask me anything.`;
    }

    setPartnerMessage(aiReply);
    setConversationHistory(prev => [...prev, { role: 'ai', text: aiReply }]);
    speakMessage(aiReply);
  };

  // Handle microphone speech recognition
  const handleMicClick = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = (event: any) => {
          setIsListening(false);
          const transcript = event.results[0][0].transcript;
          handleUserSpokenText(transcript);
        };

        recognition.onerror = () => {
          setIsListening(false);
          // Fallback simulation
          simulateResponse("That sounded very natural! Could you elaborate a bit more on that point?");
        };

        recognition.start();
      } catch {
        setTimeout(() => {
          setIsListening(false);
          simulateResponse("Great job speaking! Your pacing was very clear. Shall we try another phrase?");
        }, 2500);
      }
    } else {
      setTimeout(() => {
        setIsListening(false);
        simulateResponse("I heard you clearly! You expressed yourself with great confidence.");
      }, 2000);
    }
  };

  const handleUserSpokenText = (text: string) => {
    setConversationHistory(prev => [...prev, { role: 'user', text }]);
    
    // Elena's encouraging response
    const reply = `You said: "${text}". That was very well articulated! Keep going, how would you conclude that thought?`;
    setPartnerMessage(reply);
    setConversationHistory(prev => [...prev, { role: 'ai', text: reply }]);
    speakMessage(reply);
  };

  const simulateResponse = (reply: string) => {
    setPartnerMessage(reply);
    setConversationHistory(prev => [...prev, { role: 'ai', text: reply }]);
    speakMessage(reply);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;

    const userText = textInput.trim();
    setTextInput('');
    setShowKeyboardInput(false);
    setConversationHistory(prev => [...prev, { role: 'user', text: userText }]);

    setTimeout(() => {
      const aiReply = `Thank you for sharing: "${userText}". That is a great phrasing! Shall we continue practicing this topic?`;
      setPartnerMessage(aiReply);
      setConversationHistory(prev => [...prev, { role: 'ai', text: aiReply }]);
      speakMessage(aiReply);
    }, 600);
  };


  return (
    <div id="talk-to-ai-screen" className="practice-surface tutor-screen">
      <div className="practice-width">
        <header className="practice-topbar">
          <button id="talk-ai-back-btn" onClick={onBack} className="practice-icon-button" aria-label="Back">
            <ChevronLeft size={21} />
          </button>
          <h1>AI Speaking Partner</h1>
          <div className="relative">
            <button id="talk-ai-menu-btn" onClick={() => setShowMenu(!showMenu)} className="practice-icon-button"
              aria-label="Options" aria-expanded={showMenu}><MoreVertical size={19} /></button>
            {showMenu && (
              <div className="practice-menu">
                <button onClick={() => {
                  setIsAudioEnabled(!isAudioEnabled);
                  if ('speechSynthesis' in window && isSpeaking) window.speechSynthesis.cancel();
                  setShowMenu(false);
                }}>
                  {isAudioEnabled ? 'Mute voice' : 'Enable voice'}
                  {isAudioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
                <button onClick={() => {
                  const greeting = 'Hi! I’m your AI speaking partner. Shall we practice a workplace conversation today?';
                  setPartnerMessage(greeting);
                  setConversationHistory([{ role: 'ai', text: greeting }]);
                  speakMessage(greeting);
                  setShowMenu(false);
                }}>Restart conversation <RotateCcw size={16} /></button>
              </div>
            )}
          </div>
        </header>

        <div className="tutor-layout">
          <figure className="tutor-photo">
            <img src={teacherPhoto} alt="Elena, your speaking partner" />
            <figcaption>
              <div><strong>Elena</strong><span>AI speaking partner</span></div>
              <span className="tutor-status"><i />{isSpeaking ? 'Speaking' : 'Online'}</span>
            </figcaption>
          </figure>
          <section className="tutor-panel" aria-label="Conversation with Elena">
            <div className="tutor-message">
              <p aria-live="polite">{partnerMessage}</p>
              <button onClick={() => speakMessage(partnerMessage)} className="practice-icon-button" aria-label="Listen again">
                <Volume2 size={18} />
              </button>
            </div>
            <div className="tutor-choices">
              {[
                { text: 'Yes, let’s start!', icon: Play, color: 'text-blue-700 bg-blue-50' },
                { text: 'I want to practice interviews.', icon: Briefcase, color: 'text-purple-700 bg-purple-50' },
                { text: 'Can we talk about daily life?', icon: MessageCircle, color: 'text-emerald-700 bg-emerald-50' },
              ].map(({ text, icon: Icon, color }, index) => (
                <button key={text} id={`talk-option-${index + 1}`} onClick={() => handleSelectOption(text)}>
                  <span className={color}><Icon size={18} /></span>{text}
                </button>
              ))}
            </div>
            <div className="tutor-controls">
              <button id="talk-ai-mic-btn" onClick={handleMicClick} className="tutor-mic" aria-pressed={isListening}>
                <Mic size={20} />{isListening ? 'Stop listening' : 'Tap to speak'}
              </button>
              <button id="talk-ai-keyboard-toggle" onClick={() => setShowKeyboardInput(!showKeyboardInput)}
                className="practice-icon-button" aria-label="Type with keyboard" aria-expanded={showKeyboardInput}>
                <Keyboard size={21} />
              </button>
            </div>
            {showKeyboardInput && (
              <form onSubmit={handleSendText} className="tutor-input">
                <input value={textInput} onChange={event => setTextInput(event.target.value)}
                  placeholder="Type your message to Elena…" aria-label="Your message" autoFocus />
                <button type="submit" disabled={!textInput.trim()} aria-label="Send message"><Send size={18} /></button>
                <button type="button" onClick={() => setShowKeyboardInput(false)} aria-label="Close keyboard"><X size={17} /></button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
