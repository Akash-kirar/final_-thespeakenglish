import React, { useEffect } from 'react';
import { 
  ChevronLeft, 
  Share2, 
  Mic, 
  Gauge, 
  BookOpen, 
  FileText, 
  Bot, 
  Sparkles, 
  ArrowRight,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FeedbackData } from '../types';

interface FeedbackViewProps {
  feedback: FeedbackData;
  onBack: () => void;
  onContinue: () => void;
}

export const FeedbackView: React.FC<FeedbackViewProps> = ({ 
  feedback, 
  onBack, 
  onContinue 
}) => {
  useEffect(() => {
    // Joyful celebration confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.25 },
        colors: ['#3b82f6', '#10b981', '#a855f7', '#f59e0b']
      });
    } catch {
      // ignore
    }
  }, []);

  const safeScore = (val: unknown, fallback = 8.5) =>
    typeof val === 'number' && Number.isFinite(val) ? Math.min(10, Math.max(0, val)) : fallback;

  const overallScore = safeScore(feedback?.overallScore, 8.5);
  const pronScore = safeScore(feedback?.pronunciation?.score, 8.0);
  const fluencyScore = safeScore(feedback?.fluency?.score, 8.5);
  const vocabScore = safeScore(feedback?.vocabulary?.score, 8.0);
  const grammarScore = safeScore(feedback?.grammar?.score, 7.5);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My TheSpeakEnglish Speaking Score",
        text: `I just scored ${overallScore.toFixed(1)}/10 on TheSpeakEnglish English speaking practice! 🚀`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`I just scored ${overallScore.toFixed(1)}/10 on TheSpeakEnglish!`);
      alert("Score copied to clipboard!");
    }
  };

  return (
    <div id="feedback-view-container" className="learning-page flex flex-col lg:grid lg:grid-cols-2 lg:content-start lg:items-center lg:gap-y-4 min-h-screen bg-[#f8faff] pb-12 animate-fadeIn">
      {/* Top Header */}
      <header className="col-span-full px-5 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-100 flex items-center justify-between">
        <button 
          id="feedback-back-btn"
          onClick={onBack} 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Go Back"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <h2 className="text-base font-extrabold text-slate-900 leading-tight">Your Speaking Feedback</h2>

        <button 
          id="feedback-share-btn"
          onClick={handleShare}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Share Feedback"
        >
          <Share2 className="w-5 h-5" />
        </button>
      </header>

      {/* Main Score Hero */}
      <section className="px-5 pt-6 pb-2 flex flex-col items-center text-center relative">
        {/* Floating Bubble Badge: "You're Doing Great!" */}
        <div className="absolute top-4 right-6 transform rotate-6 z-20">
          <div className="bg-purple-100/95 border border-purple-200 text-purple-700 px-3.5 py-1.5 rounded-2xl shadow-sm">
            <span className="font-handwriting text-sm font-bold block leading-tight">
              You're Doing Great!
            </span>
          </div>
        </div>

        {/* Circular Gauge */}
        <div className="relative w-44 h-44 my-2 flex items-center justify-center">
          {/* Radial SVG Arc */}
          <svg viewBox="0 0 160 160" className="w-full h-full transform -rotate-90">
            <defs>
              <linearGradient id="scoreGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="60%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#3B82F6" />
              </linearGradient>
            </defs>
            {/* Background track */}
            <circle
              cx="80"
              cy="80"
              r="68"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Value Arc (8.5 / 10 = 85%) */}
            <circle
              cx="80"
              cy="80"
              r="68"
              fill="none"
              stroke="url(#scoreGaugeGrad)"
              strokeWidth="12"
              strokeDasharray="427"
              strokeDashoffset={427 - (427 * (overallScore / 10))}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          {/* Centered Score text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl font-black text-slate-900 tracking-tight leading-none">
              {overallScore.toFixed(1)}
            </span>
            <span className="text-xs font-semibold text-slate-400 mt-1">out of 10</span>
          </div>

          {/* Celebratory Sparkle accents */}
          <div className="absolute top-2 left-6 w-2 h-2 rounded-full bg-cyan-400 animate-ping"></div>
          <div className="absolute bottom-4 right-6 w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
        </div>

        {/* Headline and Subtitle */}
        <div className="mt-1">
          <h1 className="text-2xl font-black text-slate-900 flex items-center justify-center gap-1.5">
            <span>{feedback.headline || "Great Job!"}</span>
          </h1>
          <p className="text-slate-500 text-sm font-medium mt-1">
            {feedback.subtitle || "You spoke clearly and confidently."}
          </p>
        </div>
      </section>

      {/* Detailed Skills Section */}
      <section className="px-5 mt-4">
        <div 
          id="detailed-skills-card"
          className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-black text-slate-900">Detailed Skills</h3>
            <button 
              onClick={() => alert("Tips:\n• Pronunciation: Accent syllable rhythm\n• Fluency: Pause naturally at punctuation\n• Vocabulary: Utilize precise domain terms\n• Grammar: Consistent verb tense alignment")}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>See Tips</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-4">
            {/* 1. Pronunciation */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <Mic className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-slate-900">Pronunciation</h4>
                  <span className="text-xs font-extrabold text-slate-900">
                    {pronScore.toFixed(1)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium truncate mb-1.5">
                  {feedback?.pronunciation?.comment || "Clear and natural pronunciation"}
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${(pronScore / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 2. Fluency */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                <Gauge className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-slate-900">Fluency</h4>
                  <span className="text-xs font-extrabold text-slate-900">
                    {fluencyScore.toFixed(1)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium truncate mb-1.5">
                  {feedback?.fluency?.comment || "Smooth and continuous speaking"}
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${(fluencyScore / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 3. Vocabulary */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-slate-900">Vocabulary</h4>
                  <span className="text-xs font-extrabold text-slate-900">
                    {vocabScore.toFixed(1)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium truncate mb-1.5">
                  {feedback?.vocabulary?.comment || "Good range of words"}
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-purple-600 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${(vocabScore / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 4. Grammar */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                <FileText className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-xs font-bold text-slate-900">Grammar</h4>
                  <span className="text-xs font-extrabold text-slate-900">
                    {grammarScore.toFixed(1)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-medium truncate mb-1.5">
                  {feedback?.grammar?.comment || "Mostly accurate sentence structure"}
                </p>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-1000"
                    style={{ width: `${(grammarScore / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Feedback Card */}
      <section className="px-5 mt-4">
        <div 
          id="ai-feedback-box"
          className="bg-blue-50/70 border border-blue-100/80 rounded-3xl p-4.5 relative"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-extrabold text-slate-900">AI Feedback</h4>
            </div>
            
            <div className="flex items-center gap-1 bg-white text-blue-700 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-2xs border border-blue-100">
              <Sparkles className="w-3 h-3 text-blue-500 fill-current" />
              <span>Personalized for you</span>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-normal mt-2">
            {feedback.aiFeedback}
          </p>
        </div>
      </section>

      {/* Action Button: Continue Practice */}
      <div className="px-5 mt-6">
        <button
          id="feedback-continue-btn"
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition transform active:scale-98"
        >
          <span>Continue Practice</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
