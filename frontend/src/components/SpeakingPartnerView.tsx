import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  MoreVertical, 
  Mic, 
  MicOff, 
  Keyboard, 
  Lightbulb, 
  Send, 
  Volume2, 
  VolumeX, 
  Award, 
  Briefcase,
  GraduationCap,
  Coffee,
  Plane,
  Drama,
  FileText,
  MessageSquare,
  Headphones,
  HelpCircle
} from 'lucide-react';
import { ElenaAvatar, AkashAvatar } from './Assets';
import { teacherPhoto } from '../assets/people';
import './PracticeViews.css';
import { ChatMessage, FeedbackData, PartnerMode } from '../types';

interface SpeakingPartnerViewProps {
  onBack: () => void;
  onFinishFeedback: (feedback: FeedbackData) => void;
  initialMode?: PartnerMode;
}

export const SpeakingPartnerView: React.FC<SpeakingPartnerViewProps> = ({ 
  onBack, 
  onFinishFeedback,
  initialMode = 'AI Chat'
}) => {
  const [activeMode, setActiveMode] = useState<PartnerMode>(initialMode);
  const [activeTopic, setActiveTopic] = useState<'Workplace' | 'Interview' | 'Daily Life' | 'Travel'>('Workplace');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'ai',
      text: "Hi! I'm your AI speaking partner. Shall we practice a workplace conversation today?",
      timestamp: 'Just now'
    },
    {
      id: '2',
      role: 'user',
      text: "Yes, let's start!",
      timestamp: 'Just now'
    },
    {
      id: '3',
      role: 'ai',
      text: "Great!\nLet's do a workplace conversation. I'll play the role, and you can respond. Are you ready?",
      timestamp: 'Just now'
    }
  ]);

  const [suggestions, setSuggestions] = useState<string[]>([
    "Yes, I'm ready!",
    "Give me a sample first.",
    "Change the topic."
  ]);

  const [isRecording, setIsRecording] = useState(false);
  const [inputMode, setInputMode] = useState<'voice' | 'text'>('voice');
  const [textInput, setTextInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showTipsModal, setShowTipsModal] = useState(false);
  const [userSpokenText, setUserSpokenText] = useState('');

  const messageStreamRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    const stream = messageStreamRef.current;
    stream?.scrollTo({ top: stream.scrollHeight, behavior: 'smooth' });
  }, [messages, isLoading]);

  // Speech recognition initialization
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setUserSpokenText(transcript);
      };

      recognition.onend = () => {
        setIsRecording(false);
        if (userSpokenText.trim()) {
          handleSendUserMessage(userSpokenText.trim());
          setUserSpokenText('');
        }
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, [userSpokenText]);

  // Text-to-speech for AI partner
  const speakText = (text: string) => {
    if (!soundEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[\u{1F600}-\u{1F64F}|\u{1F300}-\u{1F5FF}|\u{1F680}-\u{1F6FF}|\u{2600}-\u{26FF}|\u{2700}-\u{27BF}]/gu, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    // Find warm female English voice if available
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => (v.name.includes("Female") || v.name.includes("Samantha") || v.name.includes("Google US English") || v.name.includes("Zira")) && v.lang.startsWith("en"));
    if (femaleVoice) utterance.voice = femaleVoice;
    window.speechSynthesis.speak(utterance);
  };

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsRecording(true);
        } catch {
          setIsRecording(false);
        }
      } else {
        // Fallback simulation if speech recognition is unsupported in iframe
        setIsRecording(true);
        setTimeout(() => {
          setIsRecording(false);
          handleSendUserMessage("I'm ready to introduce our team's upcoming project roadmap.");
        }, 2200);
      }
    }
  };

  const handleSendUserMessage = async (content: string) => {
    if (!content.trim() || isLoading) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: content,
      timestamp: 'Just now'
    };

    const updated = [...messages, newMsg];
    setMessages(updated);
    setTextInput('');
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.map(m => ({ role: m.role, content: m.text })),
          scenario: activeTopic,
          partnerName: "Elena"
        })
      });

      if (!res.ok) throw new Error("Network error");
      const data = await res.json();

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: data.reply || "That was well phrased! Tell me more about that.",
        timestamp: 'Just now'
      };

      setMessages(prev => [...prev, aiMsg]);
      if (data.suggestions && Array.isArray(data.suggestions)) {
        setSuggestions(data.suggestions);
      }

      speakText(aiMsg.text);
    } catch {
      const fallbackAi: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: "Excellent response! In a business meeting, you could also add: 'I would be happy to elaborate on the milestones.' How does that sound?",
        timestamp: 'Just now'
      };
      setMessages(prev => [...prev, fallbackAi]);
      setSuggestions(["Sounds great!", "Can you explain that again?", "Let's finish the practice."]);
      speakText(fallbackAi.text);
    } finally {
      setIsLoading(false);
    }
  };

  // Complete session & evaluate
  const handleFinishPractice = async () => {
    const userTexts = messages.filter(m => m.role === 'user').map(m => m.text).join(' ');
    
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript: userTexts || "I am ready for the workplace presentation and can introduce our milestones.",
          scenario: activeTopic
        })
      });

      const data = await res.json();
      onFinishFeedback(data);
    } catch {
      onFinishFeedback({
        overallScore: 8.5,
        pronunciation: { score: 8.0, comment: "Clear and natural pronunciation" },
        fluency: { score: 8.5, comment: "Smooth and continuous speaking" },
        vocabulary: { score: 8.0, comment: "Good range of words" },
        grammar: { score: 7.5, comment: "Mostly accurate sentence structure" },
        headline: "Great Job!",
        subtitle: "You spoke clearly and confidently.",
        aiFeedback: "You used good vocabulary and spoke naturally. Try to slow down a little in some sentences to improve clarity and grammar.",
        tips: [
          "Maintain confident eye contact when speaking.",
          "Use cohesive markers like 'In addition' and 'Consequently'.",
          "Vary your sentence length to keep conversation dynamic."
        ]
      });
    }
  };

  return (
    <div id="speaking-partner-container" className="practice-surface chat-screen">
      <div className="practice-width">
        <header className="practice-topbar">
          <button id="partner-back-btn" onClick={onBack} className="practice-icon-button" aria-label="Go back">
            <ChevronLeft size={21} />
          </button>
          <h1>AI Speaking Partner</h1>
          <div className="flex items-center gap-1">
            <button onClick={() => setSoundEnabled(!soundEnabled)} className="practice-icon-button"
              aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}>
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button onClick={() => alert("TheSpeakEnglish AI Speaking Partner")} className="practice-icon-button" aria-label="About your speaking partner">
              <MoreVertical size={18} />
            </button>
          </div>
        </header>

        <div className="chat-layout">
          <aside className="chat-settings">
            <div className="chat-partner">
              <img src={teacherPhoto} alt="" />
              <div><h2>Elena</h2><span className="chat-status"><i />Online</span></div>
            </div>
            <fieldset className="chat-options">
              <legend>Practice mode</legend>
        {[
          { mode: 'AI Chat' as PartnerMode, label: 'AI Chat', icon: MessageSquare, activeBg: 'bg-purple-600 text-white shadow-sm' },
          { mode: 'Role Play' as PartnerMode, label: 'Role Play', icon: Drama, activeBg: 'bg-rose-600 text-white shadow-sm' },
          { mode: 'Vocabulary' as PartnerMode, label: 'Vocabulary', icon: FileText, activeBg: 'bg-sky-600 text-white shadow-sm' },
          { mode: 'Pronunciation' as PartnerMode, label: 'Pronunciation', icon: Volume2, activeBg: 'bg-emerald-600 text-white shadow-sm' },
          { mode: 'Talk to AI' as PartnerMode, label: 'Talk to AI', icon: Headphones, activeBg: 'bg-amber-500 text-white shadow-sm' },
          { mode: 'Question & Answer' as PartnerMode, label: 'Q&A', icon: HelpCircle, activeBg: 'bg-indigo-600 text-white shadow-sm' },
        ].map((m) => {
          const isSelected = activeMode === m.mode;
          const Icon = m.icon;
          return (
            <button
              key={m.mode}
              aria-pressed={isSelected}
              onClick={() => {
                setActiveMode(m.mode);
                const greetings: Record<PartnerMode, string> = {
                  'AI Chat': "Hi Akash! I'm your AI speaking partner. Let's chat freely about anything on your mind today.",
                  'Role Play': "Welcome to Role Play! Let's simulate a real-world scenario: 'Workplace Team Meeting'. I'll start: 'Hi team, thank you for joining today's standup. Could everyone share their project updates?'",
                  'Vocabulary': "Welcome to Vocabulary Practice!\n\nWord: Articulate (/ɑːˈtɪk.jə.lət/)\n• Meaning in English: Able to express thoughts clearly and effectively in speech or writing.\n• Example: \"She gave an articulate presentation that convinced all executive stakeholders.\"\n\nCan you try using 'articulate' in your own sentence?",
                  'Pronunciation': "Welcome to Pronunciation Lab! Today's sentence: 'Particularly thorough communication facilitates great teamwork.' Tap the microphone below and repeat after me!",
                  'Talk to AI': "Hello Akash! Voice mode activated. You can tap the microphone to talk naturally with me or type your thoughts.",
                  'Question & Answer': "Welcome to Question & Answer! Ask me anything about English grammar, vocabulary, workplace etiquette, or conversation tips."
                };
                if (m.mode === 'Vocabulary') {
                  setSuggestions([
                    "I want to become more articulate in meetings.",
                    "Can you give me another example?",
                    "Give me another vocabulary word."
                  ]);
                } else if (m.mode === 'Talk to AI') {
                  setSuggestions([
                    "How was your day Elena?",
                    "Can we practice small talk?",
                    "Let's discuss my upcoming interview."
                  ]);
                } else if (m.mode === 'Question & Answer') {
                  setSuggestions([
                    "What is the difference between 'affect' and 'effect'?",
                    "How do I politely disagree in a meeting?",
                    "How can I sound more confident?"
                  ]);
                }
                setMessages([
                  {
                    id: Date.now().toString(),
                    role: 'ai',
                    text: greetings[m.mode],
                    timestamp: 'Just now'
                  }
                ]);
              }}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isSelected 
                  ? m.activeBg 
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{m.label}</span>
            </button>
          );
        })}
            </fieldset>
            <fieldset className="chat-options">
              <legend>Topic</legend>
        {[
          { label: 'Workplace', icon: Briefcase, color: 'text-blue-600 bg-blue-50 border-blue-200' },
          { label: 'Interview', icon: GraduationCap, color: 'text-purple-600 bg-purple-50 border-purple-200' },
          { label: 'Daily Life', icon: Coffee, color: 'text-amber-600 bg-amber-50 border-amber-200' },
          { label: 'Travel', icon: Plane, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
        ].map((item) => {
          const isCurrent = activeTopic === item.label;
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              aria-pressed={isCurrent}
              onClick={() => {
                setActiveTopic(item.label as any);
                setMessages([
                  {
                    id: Date.now().toString(),
                    role: 'ai',
                    text: `Switched to ${item.label} practice! Let's get started. How would you begin?`,
                    timestamp: 'Just now'
                  }
                ]);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                isCurrent 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs' 
                  : `${item.color} hover:opacity-90`
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
            </fieldset>
          </aside>

          <section className="chat-panel" aria-label="Conversation">
      {/* Chat Messages Stream */}
      <div ref={messageStreamRef} role="log" aria-label="Messages" className="chat-stream space-y-3">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div 
              key={msg.id} 
              className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mb-1 ring-1 ring-blue-200">
                  <ElenaAvatar size={32} />
                </div>
              )}

              <div 
                className={`max-w-[82%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-xs ${
                  isUser 
                    ? 'bg-blue-600 text-white rounded-br-xs font-medium' 
                    : 'bg-white text-slate-800 border border-slate-100 rounded-bl-xs font-normal'
                }`}
              >
                <p className="whitespace-pre-line">{msg.text}</p>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 mb-1 ring-1 ring-blue-300">
                  <AkashAvatar size={32} />
                </div>
              )}
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 text-slate-400 text-xs pl-10">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:0.2s]"></span>
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-bounce [animation-delay:0.4s]"></span>
            </div>
            <span>Elena is listening & typing...</span>
          </div>
        )}


      </div>

      {/* Suggested Quick-Replies */}
      {suggestions.length > 0 && (
        <div className="chat-replies">
          {suggestions.map((sug, idx) => (
            <button
              key={idx}
              id={`quick-reply-${idx}`}
              onClick={() => handleSendUserMessage(sug)}
              className="bg-white hover:bg-blue-50 text-blue-600 hover:text-blue-700 text-xs font-semibold px-3.5 py-2 rounded-2xl border border-blue-200 text-left shadow-xs transition active:scale-95"
            >
              {sug}
            </button>
          ))}
        </div>
      )}

      {/* User Recording Transcript Preview */}
      {isRecording && (
        <div className="mx-4 my-2 p-3 bg-blue-50 rounded-2xl border border-blue-200 flex items-center justify-between animate-pulse">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 animate-ping"></span>
            <span className="text-xs font-bold text-blue-700">Listening to your voice...</span>
          </div>
          <span className="text-xs text-slate-600 italic truncate max-w-[200px]">
            {userSpokenText || "Speak clearly now..."}
          </span>
        </div>
      )}

      {/* Text Input Mode Drawer */}
      {inputMode === 'text' && (
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2">
          <input
            type="text"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendUserMessage(textInput)}
            placeholder="Type your response in English..."
            className="flex-1 bg-slate-100 px-4 py-2.5 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500 text-slate-800"
          />
          <button
            onClick={() => handleSendUserMessage(textInput)}
            disabled={!textInput.trim()}
            aria-label="Send message"
            className="p-2.5 rounded-2xl bg-blue-600 text-white disabled:opacity-40 hover:bg-blue-700 transition"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Bottom Interactive Voice & Mic Controls */}
      <div className="chat-controls flex items-center justify-around">
        {/* Keyboard toggle */}
        <button
          id="keyboard-toggle-btn"
          onClick={() => setInputMode(inputMode === 'voice' ? 'text' : 'voice')}
          className={`flex flex-col items-center gap-1 p-2 rounded-2xl transition ${
            inputMode === 'text' ? 'text-blue-600 bg-blue-50' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Keyboard className="w-5 h-5" />
          </div>
          <span className="text-[11px] font-medium">Keyboard</span>
        </button>

        {/* Big Glowing Microphone Button */}
        <div className="flex flex-col items-center">
          <button
            id="speaking-mic-btn"
            onClick={toggleRecording}
            className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-95 shadow-xl ${
              isRecording 
                ? 'bg-rose-500 ring-4 ring-rose-200 glow-purple scale-105' 
                : 'bg-gradient-to-tr from-blue-600 via-blue-500 to-indigo-500 ring-4 ring-blue-100 hover:ring-blue-200'
            }`}
            aria-label={isRecording ? "Stop recording" : "Tap to speak"}
          >
            {/* Audio wave pulse rings */}
            {isRecording ? (
              <MicOff className="w-6 h-6 text-white stroke-[2.2]" />
            ) : (
              <Mic className="w-6 h-6 text-white stroke-[2.2]" />
            )}
          </button>
          <span className="text-xs font-bold text-slate-700 mt-1 tracking-tight">
            {isRecording ? "Tap to finish" : "Tap to speak"}
          </span>
        </div>

        {/* Tips Button */}
        <button
          id="speaking-tips-btn"
          onClick={() => setShowTipsModal(true)}
          className="flex flex-col items-center gap-1 p-2 rounded-2xl text-slate-500 hover:text-slate-800 transition"
        >
          <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Lightbulb className="w-5 h-5 text-amber-500" />
          </div>
          <span className="text-[11px] font-medium">Tips</span>
        </button>
      </div>

      {/* Floating Finish Practice Pill */}
      <div className="px-5 pb-5 text-center">
        <button
          id="finish-practice-eval-btn"
          onClick={handleFinishPractice}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold py-2.5 rounded-2xl shadow-md transition flex items-center justify-center gap-1.5 active:scale-98"
        >
          <Award className="w-4 h-4 text-amber-300" />
          <span>Finish Session & Get Feedback</span>
        </button>
      </div>

          </section>
        </div>
      </div>

      {/* Tips Modal */}
      {showTipsModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900">Speaking Tips</h3>
              </div>
              <button 
                onClick={() => setShowTipsModal(false)}
                aria-label="Close speaking tips"
                className="text-slate-400 hover:text-slate-600 font-bold p-1"
              >
                ✕
              </button>
            </div>
            <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">•</span>
                <span>Speak at a measured pace. Rushing often leads to dropped word endings.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">•</span>
                <span>Use transition signals: "First of all...", "In my opinion...", "To summarize...".</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">•</span>
                <span>Don't fear pauses! Native speakers use micro-pauses for natural cadence.</span>
              </li>
            </ul>
            <button
              onClick={() => setShowTipsModal(false)}
              className="mt-4 w-full bg-blue-600 text-white font-bold text-xs py-2.5 rounded-xl"
            >
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
