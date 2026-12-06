import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  Lightbulb, 
  Mic, 
  Check, 
  Bot, 
  Sparkles, 
  RotateCcw,
  Volume2,
  Award,
  X,
  ArrowRight
} from 'lucide-react';
import { ScreenId } from '../types';

interface QuestionAnswerViewProps {
  onBack: () => void;
  onNavigate?: (screen: ScreenId) => void;
}

const QUESTIONS = [
  {
    id: 1,
    title: "Tell me about yourself.",
    tips: [
      "Use the Present-Past-Future framework: current role, key background, and where you're heading.",
      "Keep your answer concise: aim for 60 to 90 seconds.",
      "Highlight 1-2 key achievements that demonstrate your communication and leadership.",
      "Speak at a steady, natural pace with clear articulation."
    ],
    sampleStarter: "I have over 3 years of experience in project management..."
  },
  {
    id: 2,
    title: "What are your greatest professional strengths?",
    tips: [
      "Pick 2-3 strengths directly relevant to your target career.",
      "Back each strength with a brief concrete example.",
      "Use strong action verbs like 'orchestrated', 'streamlined', 'delivered'."
    ],
    sampleStarter: "My biggest strength is cross-functional communication..."
  },
  {
    id: 3,
    title: "Describe a challenge you faced and how you overcame it.",
    tips: [
      "Use the STAR method: Situation, Task, Action, and Result.",
      "Focus on what YOU did rather than just what went wrong.",
      "Emphasize the positive learning outcome."
    ],
    sampleStarter: "In my previous project, we faced a tight deadline when..."
  },
  {
    id: 4,
    title: "Why do you want to work in an international environment?",
    tips: [
      "Express genuine curiosity for cross-cultural collaboration.",
      "Mention your commitment to continuous English improvement.",
      "Highlight how diverse perspectives inspire your best work."
    ],
    sampleStarter: "Working internationally excites me because..."
  },
  {
    id: 5,
    title: "Where do you see yourself in the next 3 to 5 years?",
    tips: [
      "Show ambition grounded in realistic progression.",
      "Express interest in mentorship or driving high-impact initiatives.",
      "Reiterate your dedication to mastery in your domain."
    ],
    sampleStarter: "Over the next few years, I aim to lead strategic initiatives..."
  }
];

export const QuestionAnswerView: React.FC<QuestionAnswerViewProps> = ({ onBack, onNavigate }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(true);
  const [seconds, setSeconds] = useState(12);
  const [showTips, setShowTips] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, { duration: number; text?: string }>>({});
  
  const timerRef = useRef<number | null>(null);

  const currentQ = QUESTIONS[currentQuestionIndex];

  // Timer effect
  useEffect(() => {
    if (isRecording && !isComplete) {
      timerRef.current = window.setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, isComplete]);

  // Format seconds to mm:ss
  const formatTime = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleRecord = () => {
    setIsRecording(!isRecording);
  };

  const handleNextQuestion = () => {
    // Record current question duration
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: { duration: seconds }
    }));

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSeconds(0);
      setIsRecording(true);
    } else {
      setIsComplete(true);
      setIsRecording(false);
    }
  };

  const handleSkip = () => {
    handleNextQuestion();
  };

  // Waveform Bar heights matching the screenshot pattern exactly
  // Far end dots, crescendo to peak 1, valley, crescendo to peak 2, decrescendo to end dots
  const waveformPattern = [
    { type: 'dot', h: 6 },
    { type: 'dot', h: 6 },
    { type: 'dot', h: 6 },
    { type: 'bar', h: 18 },
    { type: 'bar', h: 32 },
    { type: 'bar', h: 54 },
    { type: 'bar', h: 80 },
    { type: 'bar', h: 104 }, // peak 1
    { type: 'bar', h: 66 },
    { type: 'bar', h: 42 },
    { type: 'bar', h: 26 },
    { type: 'bar', h: 18 },
    { type: 'bar', h: 28 },
    { type: 'bar', h: 46 },
    { type: 'bar', h: 72 },
    { type: 'bar', h: 88 }, // peak 2
    { type: 'bar', h: 60 },
    { type: 'bar', h: 38 },
    { type: 'bar', h: 20 },
    { type: 'dot', h: 6 },
    { type: 'dot', h: 6 },
    { type: 'dot', h: 6 },
  ];

  if (isComplete) {
    return (
      <div 
        id="qa-complete-screen"
        className="practice-room w-full min-h-screen bg-[#f8faff] flex flex-col justify-between p-5 select-none antialiased"
      >
        <header className="flex items-center justify-between pt-2">
          <button 
            onClick={onBack}
            className="p-1 rounded-full hover:bg-slate-100 text-slate-800 transition"
          >
            <ChevronLeft className="w-7 h-7 stroke-[2.4]" />
          </button>
          <h1 className="text-lg font-black text-slate-900">Q&A Session Summary</h1>
          <div className="w-7" />
        </header>

        <div className="flex-1 flex flex-col items-center justify-center my-6 text-center">
          <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/20">
            <Award className="w-10 h-10" />
          </div>

          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Great Job, Akash!</h2>
          <p className="text-sm text-slate-500 font-medium mt-1.5 max-w-xs">
            You completed all 5 interview questions. Your speaking duration and coherence metrics were recorded.
          </p>

          {/* Quick Metrics Grid */}
          <div className="w-full grid grid-cols-3 gap-3 my-6">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-2xs">
              <span className="text-xs text-slate-400 font-bold block">Questions</span>
              <span className="text-xl font-black text-slate-900">5 / 5</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-2xs">
              <span className="text-xs text-slate-400 font-bold block">Fluency</span>
              <span className="text-xl font-black text-emerald-600">88%</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-white border border-slate-100 shadow-2xs">
              <span className="text-xs text-slate-400 font-bold block">Vocabulary</span>
              <span className="text-xl font-black text-blue-600">Advanced</span>
            </div>
          </div>

          <div className="w-full bg-blue-50/70 border border-blue-100 rounded-2xl p-4 text-left">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-xs mb-1">
              <Sparkles className="w-4 h-4 text-blue-600" />
              <span>Elena's AI Feedback</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              "Your opening question response was clear and structured. Work on trimming hesitation when transitioning to past achievements for maximum confidence."
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pb-4">
          <button
            onClick={() => {
              setCurrentQuestionIndex(0);
              setSeconds(0);
              setIsComplete(false);
              setIsRecording(true);
            }}
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md shadow-blue-500/25 transition active:scale-98 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practice Again</span>
          </button>

          <button
            onClick={onBack}
            className="w-full py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm transition active:scale-98"
          >
            Return to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      id="question-answer-screen"
      className="practice-room w-full min-h-screen bg-[#f8faff] flex flex-col justify-between p-4 sm:p-5 relative select-none antialiased"
    >
      {/* 1. Header: Back Chevron, "Speak Now", "💡 Tips" */}
      <header className="flex items-center justify-between pt-1 pb-2">
        <button 
          id="qa-back-btn"
          onClick={onBack}
          className="p-1 rounded-full hover:bg-slate-100 text-slate-800 transition active:scale-95"
          aria-label="Back"
        >
          <ChevronLeft className="w-7 h-7 stroke-[2.4]" />
        </button>

        <h1 className="text-[19px] font-black text-slate-900 tracking-tight">
          Speak Now
        </h1>

        {/* Tips Button */}
        <button 
          id="qa-tips-btn"
          onClick={() => setShowTips(true)}
          className="px-3 py-1.5 rounded-full bg-blue-50/80 hover:bg-blue-100 border border-blue-100/90 text-blue-600 flex items-center gap-1.5 transition active:scale-95 shadow-2xs"
        >
          <Lightbulb className="w-4 h-4 stroke-[2.2] text-blue-600 fill-blue-600/20" />
          <span className="text-xs font-black">Tips</span>
        </button>
      </header>

      {/* 2. Main Question Card */}
      <main className="flex-1 flex flex-col items-center justify-center my-2">
        <div className="w-full bg-white rounded-[32px] p-6 sm:p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-slate-100/90 flex flex-col items-center justify-between min-h-[350px]">
          {/* Question Index Pill */}
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-600">
            <span>Question&nbsp;</span>
            <span className="text-blue-600 font-black">{currentQuestionIndex + 1}</span>
            <span>&nbsp;/ {QUESTIONS.length}</span>
          </div>

          {/* Question Title */}
          <div className="my-auto py-2 text-center">
            <h2 className="text-[23px] sm:text-[25px] font-black text-slate-900 tracking-tight leading-snug">
              {currentQ.title}
            </h2>
          </div>

          {/* Sound Waveform Graphics */}
          <div className="w-full flex flex-col items-center">
            <div className="h-28 flex items-center justify-center gap-[4px] sm:gap-[5px] px-2 w-full max-w-[280px]">
              {waveformPattern.map((item, idx) => {
                if (item.type === 'dot') {
                  return (
                    <span 
                      key={idx}
                      className="w-[5px] h-[5px] rounded-full bg-[#93c5fd] flex-shrink-0"
                    />
                  );
                }

                // Dynamic height based on recording state
                const dynamicHeight = isRecording
                  ? Math.max(12, item.h + Math.sin((seconds * 4) + idx) * (item.h * 0.2))
                  : item.h;

                return (
                  <div
                    key={idx}
                    className="w-[5px] sm:w-[5.5px] rounded-full bg-[#2563eb] flex-shrink-0 transition-all duration-300"
                    style={{
                      height: `${dynamicHeight}px`,
                      opacity: isRecording ? 1 : 0.65
                    }}
                  />
                );
              })}
            </div>

            {/* Timer below waveform */}
            <div className="mt-4">
              <span className="text-[17px] font-bold text-slate-600 font-mono tracking-wider">
                {formatTime(seconds)}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* 3. Microphone Tap to Pause */}
      <div className="flex flex-col items-center my-1">
        <div className="relative flex items-center justify-center">
          {/* Outer Ring 1 */}
          <div 
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording 
                ? 'bg-[#dbeafe]/70 scale-105' 
                : 'bg-slate-100'
            }`}
          >
            {/* Mid Ring 2 */}
            <div 
              className={`w-19 h-19 rounded-full flex items-center justify-center transition-all ${
                isRecording ? 'bg-[#bfdbfe]' : 'bg-slate-200/80'
              }`}
            >
              {/* Inner Solid Microphone Button */}
              <button
                id="qa-mic-toggle-btn"
                onClick={handleToggleRecord}
                className={`w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl transition-transform active:scale-95 cursor-pointer ${
                  isRecording 
                    ? 'bg-[#1d68f0] hover:bg-[#1956c7] shadow-blue-500/35' 
                    : 'bg-slate-500 shadow-slate-400/25'
                }`}
                aria-label={isRecording ? 'Tap to pause' : 'Tap to resume'}
              >
                <Mic className="w-6.5 h-6.5 stroke-[2.4]" />
              </button>
            </div>
          </div>
        </div>

        {/* Subtitle */}
        <span className="text-xs text-slate-500 font-bold tracking-wide mt-2">
          {isRecording ? 'Tap to pause' : 'Tap to resume'}
        </span>
      </div>

      {/* 4. Action Buttons: Skip and Done */}
      <div className="w-full flex items-center justify-between px-2 mt-2 mb-3">
        {/* Skip Button */}
        <button
          id="qa-skip-btn"
          onClick={handleSkip}
          className="px-7 py-3 rounded-full bg-[#edf2f7] hover:bg-slate-200 text-slate-800 text-sm font-black transition active:scale-95"
        >
          Skip
        </button>

        {/* Done Button */}
        <button
          id="qa-done-btn"
          onClick={handleNextQuestion}
          className="px-6 py-3 rounded-full bg-[#dbeafe] hover:bg-blue-200 text-[#1d4ed8] text-sm font-black transition flex items-center gap-1.5 active:scale-95"
        >
          <span>Done</span>
          <Check className="w-4 h-4 stroke-[3]" />
        </button>
      </div>

      {/* 5. Bottom AI Status Banner */}
      <footer className="pb-2 flex justify-center">
        <div className="w-full max-w-[280px] py-3 px-5 rounded-full bg-[#e8f0fe] border border-blue-100 flex items-center justify-center gap-2.5 shadow-2xs">
          {/* Robot Avatar Icon */}
          <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-2xs">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white" stroke="none">
              <path d="M12 2a1 1 0 0 1 1 1v1.07A8.002 8.002 0 0 1 20 12v3a3 3 0 0 1-3 3h-1.07A8.002 8.002 0 0 1 12 20a8.002 8.002 0 0 1-3.93-1H7a3 3 0 0 1-3-3v-3a8.002 8.002 0 0 1 7-7.93V3a1 1 0 0 1 1-1zm-4 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm8 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/>
            </svg>
          </div>
          <span className="text-sm font-extrabold text-blue-600 tracking-tight">
            {isRecording ? 'AI is listening...' : 'AI is paused'}
          </span>
        </div>
      </footer>

      {/* 6. Tips Drawer Modal */}
      {showTips && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-slate-100 animate-slideUp">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4 fill-amber-500 text-amber-600" />
                </div>
                <h3 className="text-base font-black text-slate-900">Expert Tips</h3>
              </div>
              <button 
                onClick={() => setShowTips(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4 space-y-2.5">
              <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                For: "{currentQ.title}"
              </p>
              {currentQ.tips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2 text-xs text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                  <span className="leading-relaxed font-medium">{tip}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100 mb-4">
              <span className="text-[11px] font-bold text-slate-400 block mb-1">Starter phrase:</span>
              <p className="text-xs font-semibold text-slate-700 italic">
                "{currentQ.sampleStarter}"
              </p>
            </div>

            <button
              onClick={() => setShowTips(false)}
              className="w-full py-3 rounded-2xl bg-blue-600 text-white font-extrabold text-xs shadow-md shadow-blue-500/20"
            >
              Got it, continue speaking
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
