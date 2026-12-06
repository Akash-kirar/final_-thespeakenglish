import React, { useEffect, useState } from 'react';
import {
  ArrowRight, BookOpen, Briefcase, ChevronRight, Coffee, Crown, Drama,
  FileText, Flame, GraduationCap, Headphones, HelpCircle, MessageCircle, MessageSquare, Mic, Newspaper, Phone, Plane, Presentation, Search, ShoppingBag, Stethoscope, Users, Utensils, Volume2,
} from 'lucide-react';
import { conversationPhoto } from '../assets/people';
import { roleLearningPlans } from '../data/mockData';
import { PartnerMode, ScreenId, UserProfile } from '../types';
import './PracticeViews.css';

interface HomeViewProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenId) => void;
  onOpenScenario?: (scenarioId: string) => void;
  onSelectPartnerMode?: (mode: PartnerMode) => void;
}

const searchSuggestions = [
  'Daily conversations',
  'Vocabulary',
  'Pronunciation',
  'Grammar',
  'Books and reading',
  'Travel English',
  'Job interviews',
  'Workplace English',
  'School and exams',
  'Making friends',
] as const;

const topics = [
  { label: 'Interview', icon: Briefcase, scenarioId: 'job-interview' },
  { label: 'Workplace', icon: Users, scenarioId: 'team-meeting' },
  { label: 'Daily Life', icon: Coffee, scenarioId: 'making-friends' },
  { label: 'Travel', icon: Plane, scenarioId: 'travel-airport' },
  { label: 'Pronunciation', icon: Volume2, scenarioId: 'pronunciation-practice' },
  { label: 'Grammar', icon: BookOpen, scenarioId: 'grammar-practice' },
  { label: 'Study & Exams', icon: GraduationCap, scenarioId: 'study-discussion' },
  { label: 'Presentations', icon: Presentation, scenarioId: 'work-presentation' },
  { label: 'Phone Calls', icon: Phone, scenarioId: 'phone-call' },
  { label: 'Small Talk', icon: MessageCircle, scenarioId: 'small-talk' },
  { label: 'Customer Support', icon: Headphones, scenarioId: 'customer-support' },
  { label: 'Healthcare', icon: Stethoscope, scenarioId: 'healthcare-conversation' },
  { label: 'Shopping', icon: ShoppingBag, scenarioId: 'shopping' },
  { label: 'Restaurant', icon: Utensils, scenarioId: 'restaurant-order' },
  { label: 'News & Opinions', icon: Newspaper, scenarioId: 'news-discussion' },
];

const practiceModes = [
  { mode: 'AI Chat', id: 'ai-chat', screen: 'partner', icon: MessageSquare, description: 'Talk freely with AI', color: 'text-violet-700 bg-violet-50' },
  { mode: 'Role Play', id: 'role-play', screen: 'partner', icon: Drama, description: 'Practice real-life scenarios', color: 'text-rose-700 bg-rose-50' },
  { mode: 'Vocabulary', id: 'vocabulary', screen: 'vocabulary', icon: FileText, description: 'Learn new words', color: 'text-sky-700 bg-sky-50' },
  { mode: 'Pronunciation', id: 'pronunciation', screen: 'partner', icon: Volume2, description: 'Practice speaking clearly', color: 'text-emerald-700 bg-emerald-50' },
  { mode: 'Talk to AI', id: 'talk-to-ai', screen: 'talk_to_ai', icon: Headphones, description: 'Start a voice conversation', color: 'text-amber-700 bg-amber-50' },
  { mode: 'Question & Answer', id: 'question-and-answer', screen: 'question_answer', icon: HelpCircle, description: 'Ask about English', color: 'text-indigo-700 bg-indigo-50' },
] as const;

export const HomeView: React.FC<HomeViewProps> = ({ profile, onNavigate, onOpenScenario, onSelectPartnerMode }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState('Workplace');
  const activePlan = roleLearningPlans.find(plan => plan.role === profile.selectedGoal) ?? roleLearningPlans.find(plan => plan.role === 'Everyday English')!;

  useEffect(() => {
    if (searchFocused || searchQuery) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setSuggestionIndex(index => (index + 1) % searchSuggestions.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [searchFocused, searchQuery]);

  function openPractice(mode: PartnerMode, screen: ScreenId) {
    onSelectPartnerMode?.(mode);
    onNavigate(screen);
  }

  return (
    <div id="home-view-container" className="practice-surface">
      <div className="practice-width home-layout">
        <header className="home-header">
          <h1>Hi, {profile.name.split(' ')[0]}</h1>
        </header>

        <div className="home-search-tools">
          <form className="home-search" role="search" onSubmit={event => {
            event.preventDefault();
            if (searchQuery.trim()) onNavigate('scenarios');
          }}>
            <Search size={18} aria-hidden="true" />
            <input id="home-search-input" aria-label="Search practice topics" placeholder={`Try ${searchSuggestions[suggestionIndex]}…`}
              onFocus={() => setSearchFocused(true)} onBlur={() => setSearchFocused(false)}
              value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
            <button type="button" onClick={() => onNavigate('partner')} aria-label="Start voice practice"><Mic size={17} /></button>
          </form>
          <div className="home-topics">
            {topics.map(({ label, icon: Icon, scenarioId }) => (
              <button key={scenarioId} id={`topic-pill-${label.toLowerCase().replace(/\s+/g, '-')}`}
                aria-pressed={activeFilter === label} type="button" onClick={() => {
                  setActiveFilter(label);
                  if (onOpenScenario) onOpenScenario(scenarioId);
                  else onNavigate('scenarios');
                }}>
                <Icon size={15} aria-hidden="true" />{label}
              </button>
            ))}
          </div>
        </div>

        <section className="home-feature-row" aria-label="Featured lesson and progress">
          <div id="todays-lesson-hero-banner" className="home-lesson">
            <img src={conversationPhoto} alt="" className="home-lesson-photo" />
            <div className="home-lesson-copy">
              <p className="home-lesson-label">Today's lesson</p>
              <h2>Workplace Conversation</h2>
              <p>Learn to communicate confidently in professional settings.</p>
              <button id="start-lesson-banner-btn" type="button" onClick={() => onNavigate('course')}>
                Start lesson <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div id="your-progress-card" className="home-progress">
            <div className="flex items-center justify-between gap-2">
              <h2>Your progress</h2>
              <button id="resources-explore-btn" className="practice-link" type="button" onClick={() => onNavigate('resources')}>
                Explore resources <ChevronRight size={15} />
              </button>
            </div>
            <div className="home-progress-stats">
              {[{ icon: BookOpen, value: profile.lessonsCompleted, label: 'Lessons' },
                { icon: Flame, value: profile.streakDays, label: 'Day streak' },
                { icon: Crown, value: profile.level, label: 'Level' }].map(({ icon: Icon, value, label }) => (
                  <div key={label}>
                    <Icon size={19} className="text-indigo-600" />
                    <strong>{value}</strong><span>{label}</span>
                  </div>
                ))}
            </div>
            <div className="home-goal">
              <span>Weekly goal · {profile.weeklyGoal} lessons</span><strong>{profile.goalProgress}%</strong>
              <progress aria-label="Weekly lesson goal" max={100} value={profile.goalProgress} />
            </div>
          </div>
        </section>

        <section id="role-daily-plan" className="rounded-3xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.13em] text-indigo-600">{activePlan.label}</p>
              <h2 className="mt-1 text-lg font-black tracking-tight text-slate-900">Today’s complete speaking plan</h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600">{activePlan.dailyMission}</p>
              <p className="mt-2 text-[11px] font-semibold text-indigo-700">This week: {activePlan.weeklyOutcome}</p>
            </div>
            <button onClick={() => onNavigate('vocabulary')} className="rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white">Open vocabulary</button>
          </div>
          <ol className="mt-4 grid gap-2 sm:grid-cols-3">
            <li className="rounded-2xl bg-white p-3 text-xs text-slate-600"><strong className="block text-slate-900">1 · Learn</strong>Review 3 role-specific words with pictures.</li>
            <li className="rounded-2xl bg-white p-3 text-xs text-slate-600"><strong className="block text-slate-900">2 · Speak</strong>Practice a {activePlan.scenarioLabel.toLowerCase()} with Elena.</li>
            <li className="rounded-2xl bg-white p-3 text-xs text-slate-600"><strong className="block text-slate-900">3 · Remember</strong>Use “I know it” to set up tomorrow’s review.</li>
          </ol>
        </section>

        <section id="speak-with-ai-partner-section" className="home-practice">
          <div className="flex items-center justify-between gap-3 mb-4">
            <h2>Speak with an AI partner</h2>
            <button id="speak-ai-partner-explore-all" type="button" className="practice-link" onClick={() => openPractice('AI Chat', 'partner')}>
              Practice <ChevronRight size={16} />
            </button>
          </div>
          <div className="home-practice-grid">
            {practiceModes.map(({ mode, id, screen, icon: Icon, description, color }) => (
              <button id={`partner-card-${id}`} key={id} type="button" onClick={() => openPractice(mode, screen)}>
                <span className={`home-mode-icon ${color}`}><Icon size={22} /></span>
                <span className="home-mode-copy"><strong>{mode}</strong><small>{description}</small></span>
                <ChevronRight size={16} className="home-mode-arrow" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
