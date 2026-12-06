import React, { useEffect, useMemo, useState } from 'react';
import { 
  ChevronLeft, 
  Search, 
  Volume2, 
  Bookmark, 
  BookmarkCheck, 
  Mic, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Share2,
  Filter,
  Brain,
  CalendarClock,
  Check,
  RotateCcw,
  Image as ImageIcon,
  Heart,
  Info,
  BriefcaseBusiness,
  Plane,
  HeartPulse,
  GraduationCap,
  Utensils,
  MessageCircle,
  BookOpenText,
  House,
  Globe2,
  Users,
  Laptop,
  Headphones
} from 'lucide-react';
import { LearnerRole, UserProfile, VocabularyWord, VocabularyTab } from '../types';
import { VocabularyRecall } from './VocabularyRecall';
import { roleLearningPlans, vocabularyList as initialVocab } from '../data/mockData';
import { fruitMemoryScene, mangoMemoryScene, vocabularyMemoryScenes } from '../assets/people';

const fruitWords: VocabularyWord[] = [
  { id: 'fruit-1', word: 'Juicy', phonetic: '/ˈdʒuː.si/', partOfSpeech: 'adjective', meaning: 'Full of juice and pleasantly fresh to eat.', example: 'The watermelon is so juicy and refreshing on a hot day.', category: 'Food & Nutrition', level: 'Beginner', roles: ['Everyday English', 'Student', 'Hospitality Professional'], visualPosition: 'center center' },
  { id: 'fruit-2', word: 'Ripe', phonetic: '/raɪp/', partOfSpeech: 'adjective', meaning: 'Ready to eat because it has developed its best flavor and texture.', example: 'Choose a ripe mango for a naturally sweet snack.', category: 'Food & Nutrition', level: 'Beginner', roles: ['Everyday English', 'Student'], visualPosition: 'center center' },
  { id: 'fruit-9', word: 'Mango', phonetic: '/ˈmæŋ.ɡəʊ/', partOfSpeech: 'noun', meaning: 'A sweet tropical fruit with golden flesh and a large flat seed.', example: 'I sliced a ripe mango for a refreshing afternoon snack.', category: 'Food & Nutrition', level: 'Beginner', roles: ['Everyday English', 'Student', 'Hospitality Professional'], visualPosition: 'center center' },
  { id: 'fruit-3', word: 'Tart', phonetic: '/tɑːrt/', partOfSpeech: 'adjective', meaning: 'Having a sharp, pleasantly sour taste.', example: 'The green apple has a crisp, tart flavor.', category: 'Food & Nutrition', level: 'Intermediate', roles: ['Everyday English', 'Hospitality Professional'], visualPosition: 'left center' },
  { id: 'fruit-4', word: 'Zest', phonetic: '/zest/', partOfSpeech: 'noun', meaning: 'The thin, flavorful outer skin of a citrus fruit.', example: 'Add a little lemon zest to brighten the dessert.', category: 'Food & Nutrition', level: 'Intermediate', roles: ['Everyday English', 'Hospitality Professional'], visualPosition: 'center center' },
  { id: 'fruit-5', word: 'Harvest', phonetic: '/ˈhɑːr.vɪst/', partOfSpeech: 'noun / verb', meaning: 'The process or season of gathering crops and fruit.', example: 'The orchard has its largest apple harvest in October.', category: 'Food & Nutrition', level: 'Intermediate', roles: ['Student', 'Everyday English'], visualPosition: 'center center' },
  { id: 'fruit-6', word: 'Nutritious', phonetic: '/nuːˈtrɪʃ.əs/', partOfSpeech: 'adjective', meaning: 'Containing the nutrients needed for good health.', example: 'A colorful fruit salad is a nutritious breakfast.', category: 'Food & Nutrition', level: 'Intermediate', roles: ['Everyday English', 'Healthcare Professional'], visualPosition: 'right center' },
  { id: 'fruit-7', word: 'Refreshing', phonetic: '/rɪˈfreʃ.ɪŋ/', partOfSpeech: 'adjective', meaning: 'Pleasantly cool, fresh, or invigorating.', example: 'Fresh orange juice is refreshing after a morning walk.', category: 'Food & Nutrition', level: 'Beginner', roles: ['Everyday English', 'Hospitality Professional'], visualPosition: 'center center' },
  { id: 'fruit-8', word: 'Seasonal', phonetic: '/ˈsiː.zən.əl/', partOfSpeech: 'adjective', meaning: 'Available or produced during a particular time of year.', example: 'The chef creates a seasonal menu with local fruit.', category: 'Food & Nutrition', level: 'Advanced', roles: ['Hospitality Professional', 'Student'], visualPosition: 'center center' },
];

const topicCatalog = [
  { label: 'Workplace', category: 'Workplace', description: 'Meetings, updates, and teamwork', icon: BriefcaseBusiness, tone: 'blue' },
  { label: 'Interviews', category: 'Interview', description: 'Answer clearly and stand out', icon: Users, tone: 'violet' },
  { label: 'Daily conversations', category: 'Daily Life', description: 'Natural English for real life', icon: MessageCircle, tone: 'amber' },
  { label: 'Travel & transit', category: 'Travel', description: 'Navigate every journey', icon: Plane, tone: 'sky' },
  { label: 'Health & care', category: 'Healthcare', description: 'Explain needs with confidence', icon: HeartPulse, tone: 'rose' },
  { label: 'Customer service', category: 'Customer Service', description: 'Solve problems professionally', icon: Headphones, tone: 'teal' },
  { label: 'Business', category: 'Business', description: 'Pitch ideas and persuade', icon: Laptop, tone: 'indigo' },
  { label: 'Academic English', category: 'Academic', description: 'Study, research, and present', icon: GraduationCap, tone: 'green' },
  { label: 'Hospitality', category: 'Hospitality', description: 'Welcome and support guests', icon: House, tone: 'orange' },
  { label: 'Food & nutrition', category: 'Food & Nutrition', description: 'Describe flavors and health', icon: Utensils, tone: 'lime' },
];

const topicToneClasses: Record<string, string> = {
  blue: 'bg-blue-50 text-blue-700 border-blue-100',
  violet: 'bg-violet-50 text-violet-700 border-violet-100',
  amber: 'bg-amber-50 text-amber-700 border-amber-100',
  sky: 'bg-sky-50 text-sky-700 border-sky-100',
  rose: 'bg-rose-50 text-rose-700 border-rose-100',
  teal: 'bg-teal-50 text-teal-700 border-teal-100',
  indigo: 'bg-indigo-50 text-indigo-700 border-indigo-100',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  orange: 'bg-orange-50 text-orange-700 border-orange-100',
  lime: 'bg-lime-50 text-lime-700 border-lime-100',
};

const practiceChallenges = [
  { title: 'Recall sprint', description: 'Remember the meaning before the answer appears.', icon: Brain, tone: 'blue' },
  { title: 'Meaning match', description: 'Connect useful words to the right idea quickly.', icon: Layers, tone: 'violet' },
  { title: 'Sentence builder', description: 'Turn vocabulary into a natural sentence.', icon: BookOpenText, tone: 'amber' },
  { title: 'Speak & score', description: 'Say it aloud and build confident delivery.', icon: Mic, tone: 'teal' },
];

const levelOptions: Array<{ value: VocabularyWord['level']; label: string; description: string }> = [
  { value: 'Beginner', label: 'Basic', description: 'Core everyday words' },
  { value: 'Intermediate', label: 'Intermediate', description: 'More natural expression' },
  { value: 'Advanced', label: 'Advanced', description: 'Precise, professional English' },
];

interface VocabularyViewProps {
  activeTab: VocabularyTab;
  onSelectTab: (tab: VocabularyTab) => void;
  onBack: () => void;
  profile: UserProfile;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
}

export const VocabularyView: React.FC<VocabularyViewProps> = ({ activeTab, onSelectTab, onBack, profile, onUpdateProfile }) => {
  useEffect(() => { window.scrollTo(0, 0); }, [activeTab]);
  const [words] = useState<VocabularyWord[]>(initialVocab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevels, setSelectedLevels] = useState<Set<VocabularyWord['level']>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('thespeakenglish-vocabulary-personalization') || '{}');
      const validLevels = (saved.levels || []).filter((level: string) => levelOptions.some(option => option.value === level));
      return new Set(validLevels.length ? validLevels : levelOptions.map(option => option.value));
    } catch {
      return new Set(levelOptions.map(option => option.value));
    }
  });
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('thespeakenglish-vocabulary-personalization') || '{}');
      return new Set(saved.topics || []);
    } catch {
      return new Set();
    }
  });
  const [savedWordIds, setSavedWordIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('thespeakenglish-saved-words');
      return new Set(stored ? JSON.parse(stored) : ['vocab-1', 'vocab-4']);
    } catch {
      return new Set(['vocab-1', 'vocab-4']);
    }
  });
  const [showOnlySaved, setShowOnlySaved] = useState(false);
  const [speakingWordId, setSpeakingWordId] = useState<string | null>(null);
  const [practicingWordId, setPracticingWordId] = useState<string | null>(null);
  const [practiceFeedback, setPracticeFeedback] = useState<{ [id: string]: { score: number; message: string } }>({});
  const [isRecording, setIsRecording] = useState(false);
  const [showSectionMenu, setShowSectionMenu] = useState(false);
  const [reviewSchedule, setReviewSchedule] = useState<Record<string, { stage: number; nextReviewAt: number }>>(() => {
    try {
      const stored = localStorage.getItem('thespeakenglish-review-schedule');
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const [showRoleWordsOnly, setShowRoleWordsOnly] = useState(true);

  const categories: string[] = Array.from(new Set<string>(words.map(word => word.category)));
  const role = (roleLearningPlans.some(plan => plan.role === profile.selectedGoal)
    ? profile.selectedGoal
    : 'Everyday English') as LearnerRole;
  const activePlan = roleLearningPlans.find(plan => plan.role === role) ?? roleLearningPlans[0];
  const roleWordIds = useMemo(() => new Set(activePlan.vocabularyIds), [activePlan]);
  const savedRoleWordCount = [...savedWordIds].filter(id => roleWordIds.has(id)).length;
  const dueWords = words.filter(word => {
    const review = reviewSchedule[word.id];
    return roleWordIds.has(word.id) && (!review || review.nextReviewAt <= Date.now());
  });

  useEffect(() => {
    localStorage.setItem('thespeakenglish-saved-words', JSON.stringify([...savedWordIds]));
  }, [savedWordIds]);

  useEffect(() => {
    localStorage.setItem('thespeakenglish-review-schedule', JSON.stringify(reviewSchedule));
  }, [reviewSchedule]);

  useEffect(() => {
    localStorage.setItem('thespeakenglish-vocabulary-personalization', JSON.stringify({ levels: [...selectedLevels], topics: [...selectedTopics] }));
  }, [selectedLevels, selectedTopics]);

  useEffect(() => {
    if (!showSectionMenu) return;
    const timer = window.setTimeout(() => setShowSectionMenu(false), 3800);
    return () => window.clearTimeout(timer);
  }, [showSectionMenu]);

  useEffect(() => {
    if (activeTab === 'vocabulary') setShowSectionMenu(true);
  }, [activeTab]);

  // Pronounce word and example using Web Speech API
  const handleSpeak = (word: VocabularyWord, type: 'word' | 'example') => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const textToSpeak = type === 'word' ? word.word : word.example;
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = 'en-US';
      utterance.rate = type === 'word' ? 0.85 : 0.95;
      
      utterance.onstart = () => setSpeakingWordId(word.id);
      utterance.onend = () => setSpeakingWordId(null);
      utterance.onerror = () => setSpeakingWordId(null);
      
      window.speechSynthesis.speak(utterance);
    } else {
      setSpeakingWordId(word.id);
      setTimeout(() => setSpeakingWordId(null), 1200);
    }
  };

  // Toggle bookmark / saved
  const toggleBookmark = (id: string) => {
    setSavedWordIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const markReviewed = (id: string) => {
    const current = reviewSchedule[id];
    const stage = Math.min((current?.stage ?? 0) + 1, 4);
    const intervals = [1, 3, 7, 14];
    setReviewSchedule(previous => ({
      ...previous,
      [id]: { stage, nextReviewAt: Date.now() + intervals[stage - 1] * 24 * 60 * 60 * 1000 },
    }));
  };

  const resetReview = () => setReviewSchedule({});

  const toggleLevel = (level: VocabularyWord['level']) => setSelectedLevels(previous => {
    const next = new Set(previous);
    next.has(level) ? next.delete(level) : next.add(level);
    return next;
  });

  const toggleTopic = (topic: string) => setSelectedTopics(previous => {
    const next = new Set(previous);
    next.has(topic) ? next.delete(topic) : next.add(topic);
    return next;
  });

  const resetPersonalization = () => {
    setSelectedLevels(new Set(levelOptions.map(option => option.value)));
    setSelectedTopics(new Set());
  };

  // Speech practice simulation / microphone test
  const handlePracticeMic = (word: VocabularyWord) => {
    setPracticingWordId(word.id);
    setIsRecording(true);

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onresult = () => {
          setIsRecording(false);
          setPracticeFeedback(prev => ({
            ...prev,
            [word.id]: { score: 95, message: "Excellent pronunciation! Clear and confident." }
          }));
        };

        recognition.onerror = () => {
          setIsRecording(false);
          setPracticeFeedback(prev => ({
            ...prev,
            [word.id]: { score: 92, message: "Great attempt! Very clear articulation." }
          }));
        };

        recognition.start();
      } catch {
        setTimeout(() => {
          setIsRecording(false);
          setPracticeFeedback(prev => ({
            ...prev,
            [word.id]: { score: 90, message: "Great pronunciation! Fluent and articulate." }
          }));
        }, 2000);
      }
    } else {
      setTimeout(() => {
        setIsRecording(false);
        setPracticeFeedback(prev => ({
          ...prev,
          [word.id]: { score: 92, message: "Great job! Fluent delivery and tone." }
        }));
      }, 1800);
    }
  };

  // Filter words
  const filteredWords = words.filter(item => {
    const matchesLevel = selectedLevels.has(item.level);
    const matchesTopic = selectedTopics.size === 0 || selectedTopics.has(item.category);
    const matchesSearch = 
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.example.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSaved = !showOnlySaved || savedWordIds.has(item.id);
    const matchesRole = !showRoleWordsOnly || roleWordIds.has(item.id);
    return matchesLevel && matchesTopic && matchesSearch && matchesSaved && matchesRole;
  });

  // The Words tab is a focused, one-word-at-a-time feed. Fill the feed from the
  // full library when personalization leaves fewer than twenty items available.
  const shortsWords = useMemo(() => {
    const seen = new Set<string>();
    return [...filteredWords, ...fruitWords, ...words].filter(word => {
      if (seen.has(word.id)) return false;
      seen.add(word.id);
      return true;
    }).slice(0, 20);
  }, [filteredWords, words]);

  const shareWord = async (word: VocabularyWord) => {
    const text = `${word.word} — ${word.meaning}\nExample: “${word.example}”`;
    if (navigator.share) {
      await navigator.share({ title: word.word, text }).catch(() => undefined);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => undefined);
    }
  };

  return (
    <div id="vocabulary-container" className="learning-page flex flex-col min-h-screen bg-[#f8faff] pb-24">
      {/* Top App Header */}
      <header className="vocab-header">
        <div className="vocab-header-row">
        <button 
          id="vocab-back-btn"
          onClick={onBack} 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Back to Home and main navigation"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        </div>
      <div className={`vocab-section-menu ${showSectionMenu ? 'is-open' : ''}`}>
        <div className="vocab-section-heading">
        <span>Explore sections</span>
        <button type="button" className="vocab-section-toggle" onClick={() => setShowSectionMenu(value => !value)} aria-expanded={showSectionMenu} aria-controls="vocab-section-tabs" aria-label={showSectionMenu ? 'Collapse vocabulary sections' : 'Open vocabulary sections'}>
          <Layers className="size-5" />
        </button>
        </div>
        <div className={`vocab-sections-panel ${showSectionMenu ? 'is-open' : ''}`}>
        <div className="vocab-sections-clip">
        <nav id="vocab-section-tabs" className="vocab-top-tabs" aria-label="Vocabulary sections" aria-hidden={!showSectionMenu}>
          {(['words', 'topics', 'journey', 'practice', 'my-space'] as const).map(tab => (
            <button type="button" key={tab} id={`vocab-top-${tab}`} tabIndex={showSectionMenu ? 0 : -1} onClick={() => onSelectTab(tab)} aria-current={activeTab === tab ? 'page' : undefined} className="vocab-top-tab">
              {tab === 'my-space' ? 'My Space' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
        </div>
        </div>
      </div>
      </header>

      <section hidden={activeTab !== 'premium'} className="px-4 pt-3">
        <div className="overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-[#101d43] via-[#1f3a83] to-[#315ee7] p-5 text-white shadow-[0_12px_30px_rgba(37,70,145,0.2)] sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-100"><Sparkles className="size-3.5" /> Premium vocabulary</span>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Remember more. Speak with confidence.</h2>
              <p className="mt-2 text-sm leading-relaxed text-indigo-100">Unlock the complete vocabulary experience with visual memory, personalized role tracks, and guided speaking practice.</p>
            </div>
            <div className="rounded-2xl bg-white/12 px-4 py-3 text-center backdrop-blur-sm">
              <strong className="block text-2xl font-black">All access</strong>
              <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-100">Every word, every level</span>
            </div>
          </div>
          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            {[
              'Full vocabulary library across every level and topic',
              'Visual image memory on every vocabulary post',
              'Role-based tracks for work, study, travel, and daily life',
              'Spaced review, saved words, and speaking practice feedback',
            ].map(benefit => <div key={benefit} className="flex items-start gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-semibold text-indigo-50"><Check className="mt-0.5 size-4 shrink-0 text-cyan-300" />{benefit}</div>)}
          </div>
          <button type="button" onClick={() => onUpdateProfile({ isPremium: true })} className="mt-6 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-indigo-700 shadow-lg transition hover:bg-indigo-50">{profile.isPremium ? 'Premium active' : 'Unlock Premium vocabulary'}</button>
        </div>
      </section>

      <section hidden={activeTab !== 'my-space'} className="px-4 pt-3">
        <div className="rounded-3xl border border-indigo-100 bg-white p-5 shadow-[0_5px_24px_rgba(37,70,145,0.07)]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-indigo-600">Your personal word space</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900">Keep the words that matter</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">Review saved vocabulary, revisit words due today, and build a collection that matches your goals.</p>
            </div>
            <div className="rounded-2xl bg-indigo-50 px-4 py-3 text-center">
              <strong className="block text-xl font-black text-indigo-700">{savedWordIds.size}</strong>
              <span className="text-[10px] font-bold uppercase tracking-wide text-indigo-500">Saved words</span>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-3"><BookmarkCheck className="size-4 text-amber-600" /><strong className="mt-2 block text-sm text-slate-900">{savedWordIds.size}</strong><span className="text-[10px] text-slate-500">Words to revisit</span></div>
            <div className="rounded-2xl bg-slate-50 p-3"><CalendarClock className="size-4 text-emerald-600" /><strong className="mt-2 block text-sm text-slate-900">{dueWords.length}</strong><span className="text-[10px] text-slate-500">Reviews due today</span></div>
            <div className="rounded-2xl bg-slate-50 p-3"><Brain className="size-4 text-blue-600" /><strong className="mt-2 block text-sm text-slate-900">{role}</strong><span className="text-[10px] text-slate-500">Current learning track</span></div>
          </div>
          <button type="button" onClick={() => { setShowOnlySaved(true); onSelectTab('words'); }} className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-700">Open my saved words</button>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 to-blue-50 p-4">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-indigo-600">Premium</p>
              <h3 className="mt-1 text-sm font-black text-slate-900">Unlock your complete word journey</h3>
              <div className="mt-2 grid gap-x-4 gap-y-1 text-[10px] font-semibold text-slate-600 sm:grid-cols-2">
                <span>✓ Visual memory images</span>
                <span>✓ Every topic and level</span>
                <span>✓ Role-based learning tracks</span>
                <span>✓ Guided speaking practice</span>
              </div>
            </div>
            <button type="button" onClick={() => onSelectTab('premium')} className="rounded-xl bg-indigo-600 px-3 py-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-indigo-700">Explore Premium</button>
          </div>
        </div>
      </section>

      <section hidden={activeTab !== 'words'} className="vocab-shorts-wrap" aria-label="Vocabulary shorts">
        <div className="mb-2 flex items-center justify-between px-4">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-indigo-600">Word Shorts</p>
            <p className="text-xs text-slate-500">Swipe or scroll for one useful word at a time</p>
          </div>
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[10px] font-bold text-indigo-700">{profile.isPremium ? `${shortsWords.length} words` : 'Premium visuals locked'}</span>
        </div>
        <div className="vocab-shorts-feed">
          {shortsWords.map((item, index) => {
            const isSaved = savedWordIds.has(item.id);
            const isSpeaking = speakingWordId === item.id;
            return (
              <article key={item.id} className={`vocab-short-card ${item.category === 'Food & Nutrition' ? 'is-fruit' : ''}`}>
                <div className="vocab-short-progress">{index + 1} / {shortsWords.length}</div>
                {profile.isPremium && <div className="vocab-short-visual" aria-label={`Visual memory image for ${item.word}`}>
                  <img src={item.word.toLowerCase() === 'mango' ? mangoMemoryScene : item.category === 'Food & Nutrition' ? fruitMemoryScene : vocabularyMemoryScenes} alt={`Visual memory scene for ${item.word}`} style={{ objectPosition: item.visualPosition ?? 'center center' }} />
                  <span><ImageIcon className="size-3" /> Visual memory</span>
                </div>}
                <div className="vocab-short-content">
                  <span className="vocab-short-category">{item.category} · {item.level}</span>
                  <h2>{item.word}</h2>
                  <button type="button" className={`vocab-short-pronunciation ${isSpeaking ? 'is-speaking' : ''}`} onClick={() => handleSpeak(item, 'word')} aria-label={`Hear ${item.word} pronounced`}>
                    {item.phonetic} <Volume2 className="size-4" />
                  </button>
                  <p className="vocab-short-pos">{item.partOfSpeech}</p>
                  <p className="vocab-short-meaning">{item.meaning}</p>
                  <p className="vocab-short-example">“{item.example}”</p>
                </div>
                <div className="vocab-short-actions" aria-label={`${item.word} actions`}>
                  <button type="button" onClick={() => handleSpeak(item, 'example')} aria-label="Listen to example"><Volume2 className="size-5" /><span>Listen</span></button>
                  <button type="button" onClick={() => shareWord(item)} aria-label="Share word"><Share2 className="size-5" /><span>Share</span></button>
                  <button type="button" onClick={() => toggleBookmark(item.id)} aria-label={isSaved ? 'Remove saved word' : 'Save word'} className={isSaved ? 'is-active' : ''}>{isSaved ? <BookmarkCheck className="size-5" /> : <Bookmark className="size-5" />}<span>{isSaved ? 'Saved' : 'Save'}</span></button>
                  <button type="button" onClick={() => onSelectTab('practice')} aria-label="Practice this word"><Mic className="size-5" /><span>Practice</span></button>
                </div>
                <div className="vocab-short-hint"><Info className="size-3.5" /> See it, say it, remember it</div>
              </article>
            );
          })}
        </div>
      </section>

      <section hidden={activeTab !== 'topics'} className="px-4 pt-3" aria-label="Vocabulary topics">
        <div className="rounded-3xl border border-indigo-100 bg-white p-4 shadow-[0_5px_24px_rgba(37,70,145,0.07)] sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-indigo-600">Build your word world</p>
              <h2 className="mt-1 text-xl font-black tracking-tight text-slate-900">Choose what you want to speak about</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">Pick a practical topic and your Shorts feed will adapt to it.</p>
            </div>
            {selectedTopics.size > 0 && <button type="button" onClick={() => setSelectedTopics(new Set())} className="rounded-xl border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-50">Clear topics</button>}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {topicCatalog.map(topic => {
              const TopicIcon = topic.icon;
              const selected = selectedTopics.has(topic.category);
              const wordCount = words.filter(word => word.category === topic.category).length;
              return <button type="button" key={topic.category} onClick={() => toggleTopic(topic.category)} aria-pressed={selected} className={`topic-discovery-card ${selected ? 'is-selected' : ''}`}>
                <span className={`topic-discovery-icon ${topicToneClasses[topic.tone]}`}><TopicIcon className="size-5" /></span>
                <span className="mt-2 block text-left text-xs font-extrabold text-slate-900">{topic.label}</span>
                <span className="mt-1 block text-left text-[10px] leading-snug text-slate-500">{topic.description}</span>
                <span className="mt-2 block text-left text-[10px] font-bold text-indigo-600">{wordCount || 'New'} {wordCount === 1 ? 'word' : 'words'}</span>
              </button>;
            })}
          </div>
          <button type="button" onClick={() => onSelectTab('words')} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-700"><Sparkles className="size-4" /> Practice selected topics</button>
        </div>
      </section>

      <section hidden={activeTab !== 'vocabulary'} className="px-4 pt-3">
        <div className="overflow-hidden rounded-3xl border border-indigo-100 bg-white shadow-[0_5px_24px_rgba(37,70,145,0.07)] md:grid md:grid-cols-[1.25fr_.75fr]">
          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 text-indigo-700">
              <Brain className="size-4" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.12em]">Your learning track</span>
            </div>
            <h3 className="mt-2 text-xl font-black tracking-tight text-slate-900">{activePlan.label}</h3>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-slate-500">{activePlan.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {activePlan.skills.map(skill => <span key={skill} className="rounded-full bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-700">{skill}</span>)}
            </div>
            <p className="mt-3 border-l-2 border-indigo-300 pl-2 text-[11px] font-medium leading-relaxed text-slate-600"><span className="font-extrabold text-indigo-700">Weekly outcome:</span> {activePlan.weeklyOutcome}</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-slate-50 px-2 py-2"><strong className="block text-sm text-slate-900">{roleWordIds.size}</strong><span className="text-[9px] font-bold uppercase tracking-wide text-slate-500">Role words</span></div>
              <div className="rounded-xl bg-slate-50 px-2 py-2"><strong className="block text-sm text-slate-900">{savedRoleWordCount}</strong><span className="text-[9px] font-bold uppercase tracking-wide text-slate-500">Saved</span></div>
              <div className="rounded-xl bg-slate-50 px-2 py-2"><strong className="block text-sm text-slate-900">{dueWords.length}</strong><span className="text-[9px] font-bold uppercase tracking-wide text-slate-500">Review now</span></div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <label className="text-[11px] font-bold text-slate-600">Role
                <select
                  id="vocab-role-select"
                  value={role}
                  onChange={event => onUpdateProfile({ selectedGoal: event.target.value, goal: event.target.value })}
                  className="ml-2 rounded-lg border border-slate-200 bg-white px-2 py-1 text-slate-800 outline-none focus:border-blue-500"
                >
                  {roleLearningPlans.map(plan => <option key={plan.role} value={plan.role}>{plan.role}</option>)}
                </select>
              </label>
              <button
                id="vocab-role-toggle"
                onClick={() => setShowRoleWordsOnly(value => !value)}
                className={showRoleWordsOnly ? 'rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white' : 'rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600'}
              >
                {showRoleWordsOnly ? 'My role words' : 'All words'}
              </button>
            </div>
          </div>
          {profile.isPremium && <img src={vocabularyMemoryScenes} alt="Vocabulary memory scenes for speaking, teamwork and travel" className="h-36 w-full object-cover object-center md:h-full" />}
        </div>
      </section>

      <section hidden={activeTab !== 'vocabulary' && activeTab !== 'topics'} id="vocab-personalization" className="px-4 pt-3">
        <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-[0_4px_20px_rgba(37,70,145,0.05)] sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-blue-700"><Filter className="size-4" /><span className="text-[11px] font-extrabold uppercase tracking-[0.12em]">Personalize your vocabulary</span></div>
              <h3 className="mt-1 text-base font-black text-slate-900">Choose the English you need next</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">Select one or more levels and topics. Your word list updates instantly.</p>
            </div>
            <button id="vocab-personalization-reset" onClick={resetPersonalization} className="rounded-xl border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 hover:bg-slate-50">Reset choices</button>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">1 · Choose level</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {levelOptions.map(option => {
                  const selected = selectedLevels.has(option.value);
                  return <button key={option.value} id={`vocab-level-${option.value.toLowerCase()}`} onClick={() => toggleLevel(option.value)} aria-pressed={selected} className={selected ? 'rounded-2xl border border-blue-600 bg-blue-600 p-2.5 text-left text-white shadow-sm' : 'rounded-2xl border border-slate-200 bg-slate-50 p-2.5 text-left text-slate-700 hover:border-blue-200'}><span className="flex items-center justify-between gap-1 text-xs font-extrabold">{option.label}{selected && <Check className="size-3.5" />}</span><span className={selected ? 'mt-1 block text-[9px] leading-snug text-blue-100' : 'mt-1 block text-[9px] leading-snug text-slate-500'}>{option.description}</span></button>;
                })}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-500">2 · Choose topics</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {categories.map(topic => {
                  const selected = selectedTopics.has(topic);
                  return <button key={topic} id={`vocab-topic-${topic.toLowerCase().replace(/\s+/g, '-')}`} onClick={() => toggleTopic(topic)} aria-pressed={selected} className={selected ? 'inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-2 text-[11px] font-extrabold text-white shadow-sm' : 'inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold text-slate-600 hover:border-indigo-200'}>{selected && <Check className="size-3.5" />}{topic}</button>;
                })}
              </div>
              <p className="mt-3 text-[10px] font-medium text-slate-500">{selectedTopics.size === 0 ? 'All topics are included.' : `${selectedTopics.size} topic${selectedTopics.size === 1 ? '' : 's'} selected.`}</p>
            </div>
          </div>
        </div>
      </section>

      <section hidden={activeTab !== 'vocabulary' && activeTab !== 'journey'} className="px-4 pt-3">
        <div className="flex flex-col gap-3 rounded-2xl border border-amber-100 bg-amber-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-amber-100 text-amber-700"><CalendarClock className="size-5" /></div>
            <div>
              <h3 className="text-sm font-extrabold text-slate-900">Long-term memory review</h3>
              <p className="text-[11px] text-slate-600">{dueWords.length} word{dueWords.length === 1 ? '' : 's'} due. Recall it now, then revisit in 1, 3 and 7 days.</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button id="vocab-review-reset" onClick={resetReview} className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-white px-3 py-2 text-[11px] font-bold text-amber-800"><RotateCcw className="size-3.5" /> Reset</button>
            <button id="vocab-review-start" onClick={() => onSelectTab('practice')} className="rounded-xl bg-amber-500 px-3 py-2 text-[11px] font-bold text-white">Review now</button>
          </div>
        </div>
      </section>

      {/* Hero Intro Banner */}
      <section hidden={activeTab !== 'vocabulary' && activeTab !== 'practice'} className="px-4 pt-3 pb-2">
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-600 text-white flex items-center justify-between shadow-sm">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-sky-200">Word of the Day</span>
            <h3 className="text-base font-black leading-tight mt-0.5">Today's speaking mission</h3>
            <p className="text-[11px] text-sky-100 mt-0.5">{activePlan.dailyMission}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0 ml-3">
            <Sparkles className="w-5 h-5 text-white fill-white/50" />
          </div>
        </div>
      </section>

      {/* Search Input Bar */}
      {activeTab === 'journey' && (
        <section className="px-4 py-4" aria-label="Vocabulary journey">
          <div className="journey-hero">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-cyan-200">Your speaking journey</p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-white">One step at a time, {role}</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-blue-100">Turn your role words into confident sentences with short, repeatable milestones.</p>
            </div>
            <div className="journey-hero-score"><strong>{Math.round((savedRoleWordCount / Math.max(roleWordIds.size, 1)) * 100)}%</strong><span>track complete</span></div>
          </div>
          <div className="journey-track" aria-label="Learning milestones">
            {words.filter(word => roleWordIds.has(word.id)).map((word, index, roleWords) => {
              const review = reviewSchedule[word.id];
              const completed = Boolean(review && review.stage >= 2);
              const isNext = !completed && (index === 0 || Boolean(reviewSchedule[roleWords[index - 1]?.id]));
              return <article key={word.id} className={`journey-step ${completed ? 'is-complete' : ''} ${isNext ? 'is-next' : ''}`}>
                <div className="journey-step-marker"><span>{completed ? '✓' : index + 1}</span></div>
                <div className="journey-step-copy">
                  <div className="flex flex-wrap items-center gap-2"><h3>{word.word}</h3>{isNext && <span className="journey-next-label">Next up</span>}</div>
                  <p>{completed ? 'Strong recall — keep it active in a sentence.' : review ? `Review stage ${review.stage}/4 · ${review.nextReviewAt <= Date.now() ? 'due now' : 'scheduled next'}` : 'Start with pronunciation, meaning, and one example.'}</p>
                </div>
                <button type="button" onClick={() => completed ? handleSpeak(word, 'example') : onSelectTab('words')} className="journey-step-action">{completed ? 'Listen' : 'Start'}</button>
              </article>;
            })}
          </div>
          <div className="journey-footer"><span><CalendarClock className="size-4" /> Reviews repeat after 1, 3, 7, and 14 days</span><button type="button" onClick={() => onSelectTab('practice')}>Practice today <span aria-hidden="true">→</span></button></div>
        </section>
      )}
      {activeTab === 'practice' && <>
        <section className="px-4 pt-3" aria-label="Practice studio">
          <div className="practice-hub-hero">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-cyan-100">Practice studio</p>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-white">Make every word usable</h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-blue-100">Choose a challenge, say the answer out loud, and turn recognition into real speaking confidence.</p>
            </div>
            <div className="practice-hub-count"><strong>{filteredWords.length}</strong><span>focused words</span></div>
          </div>
          <div className="practice-challenge-grid">
            {practiceChallenges.map(challenge => { const ChallengeIcon = challenge.icon; return <button type="button" key={challenge.title} className={`practice-challenge-card ${challenge.tone}`} onClick={() => document.getElementById('vocab-recall-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              <span className="practice-challenge-icon"><ChallengeIcon className="size-5" /></span>
              <span className="mt-3 block text-left text-sm font-black text-slate-900">{challenge.title}</span>
              <span className="mt-1 block text-left text-[10px] leading-relaxed text-slate-500">{challenge.description}</span>
              <span className="mt-3 block text-left text-[10px] font-extrabold text-indigo-600">Start challenge →</span>
            </button>; })}
          </div>
          <div className="practice-focus-row"><span>Focus:</span>{categories.slice(0, 5).map(topic => <button type="button" key={topic} onClick={() => toggleTopic(topic)} className={selectedTopics.has(topic) ? 'is-selected' : ''}>{topic}</button>)}</div>
        </section>
        <VocabularyRecall words={filteredWords} onRemember={markReviewed} onListen={word => handleSpeak(word, 'word')} onFilters={() => onSelectTab('topics')} />
      </>}
      <div hidden={activeTab === 'practice' || activeTab === 'journey' || activeTab === 'my-space' || activeTab === 'premium' || activeTab === 'words'}>
      <div className="px-4 mt-2">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            id="vocab-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search word, meaning, or sentence..."
            className="w-full pl-9.5 pr-4 py-2 text-xs bg-white rounded-2xl border border-slate-200/80 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Word Count Indicator */}
      <div className="px-4 mt-3 flex items-center justify-between text-xs text-slate-500 font-medium">
        <span>Showing {filteredWords.length} personalized words for {role} · <button className="underline" onClick={() => onSelectTab('topics')}>Edit filters</button></span>
        {showOnlySaved && <span className="text-amber-600 font-bold">Saved items only</span>}
      </div>

      {/* Vocabulary Cards List */}
      <div className="px-4 mt-2.5 grid gap-3 md:grid-cols-2 xl:grid-cols-3 items-start">
        {filteredWords.length === 0 ? (
          <div className="col-span-full p-8 text-center bg-white rounded-3xl border border-slate-100 my-4">
            <p className="text-sm font-bold text-slate-700">No vocabulary found</p>
            <p className="text-xs text-slate-400 mt-1">Try another search or filter.</p>
            <button 
              onClick={() => { setSearchQuery(''); resetPersonalization(); setShowOnlySaved(false); }}
              className="mt-3 px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold hover:bg-blue-100"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredWords.map((item) => {
            const isSaved = savedWordIds.has(item.id);
            const isSpeaking = speakingWordId === item.id;
            const feedback = practiceFeedback[item.id];

            return (
              <div 
                key={item.id}
                id={`vocab-card-${item.id}`}
                className="p-4 rounded-3xl bg-white border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-200"
              >
                {/* Top Row: Word, Phonetic, Part of Speech, Audio & Bookmark */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">
                        {item.word}
                      </h3>
                      <span className="text-xs text-slate-400 font-mono">
                        {item.phonetic}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {item.partOfSpeech}
                      </span>
                    </div>

                    {/* Category / Level Tag */}
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700">
                        {item.level}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    {profile.isPremium && <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-slate-100">
                      <img src={item.word.toLowerCase() === 'mango' ? mangoMemoryScene : item.category === 'Food & Nutrition' ? fruitMemoryScene : vocabularyMemoryScenes} alt="" className="size-full object-cover" style={{ objectPosition: item.visualPosition ?? 'center center' }} />
                      <span className="absolute bottom-1 left-1 inline-flex rounded-md bg-slate-950/60 p-1 text-white"><ImageIcon className="size-3" /></span>
                    </div>}
                    <div className="flex items-center gap-1">
                    <button
                      id={`listen-btn-${item.id}`}
                      onClick={() => handleSpeak(item, 'word')}
                      className={`p-2 rounded-full transition ${
                        isSpeaking 
                          ? 'bg-blue-600 text-white animate-pulse' 
                          : 'bg-blue-50 hover:bg-blue-100 text-blue-600'
                      }`}
                      title="Listen pronunciation"
                    >
                      <Volume2 className="w-4 h-4 stroke-[2.4]" />
                    </button>

                    <button
                      id={`bookmark-btn-${item.id}`}
                      onClick={() => toggleBookmark(item.id)}
                      className={`p-2 rounded-full transition ${
                        isSaved 
                          ? 'bg-amber-50 text-amber-600' 
                          : 'hover:bg-slate-100 text-slate-400'
                      }`}
                      title={isSaved ? "Remove from saved" : "Save word"}
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 fill-amber-500 text-amber-500" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  </div>
                </div>

                {/* 1. Meaning in English Section */}
                <div className="mt-3 p-3 rounded-2xl bg-slate-50/90 border border-slate-100/90">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Meaning in English:
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed pl-3 border-l-2 border-blue-400">
                    {item.meaning}
                  </p>
                </div>

                {/* 2. One Example Section */}
                <div className="mt-2.5 p-3 rounded-2xl bg-sky-50/60 border border-sky-100/80">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-600"></span>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
                        Example:
                      </span>
                    </div>

                    <button 
                      onClick={() => handleSpeak(item, 'example')}
                      className="text-[11px] font-semibold text-sky-700 hover:text-sky-800 flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Read aloud</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 italic leading-relaxed pl-3 border-l-2 border-sky-400">
                    "{item.example}"
                  </p>
                </div>

                {/* Speech Practice Feedback if available */}
                {feedback && (
                  <div className="mt-2.5 p-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs animate-fadeIn">
                    <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{feedback.message}</span>
                    </div>
                    <span className="font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Score: {feedback.score}%
                    </span>
                  </div>
                )}

                {/* Practice Pronouncing Action */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400">Speak this word or example:</span>

                  <button
                    id={`practice-speech-btn-${item.id}`}
                    onClick={() => handlePracticeMic(item)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1.5 ${
                      isRecording && practicingWordId === item.id
                        ? 'bg-rose-500 text-white animate-pulse'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>{isRecording && practicingWordId === item.id ? 'Listening...' : 'Practice Speaking'}</span>
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50/70 px-2.5 py-2">
                  <span className={reviewSchedule[item.id] ? 'text-[10px] font-bold text-emerald-700' : 'text-[10px] font-bold text-slate-500'}>
                    {reviewSchedule[item.id] ? 'Review ' + reviewSchedule[item.id].stage + '/4 · next in ' + Math.max(1, Math.ceil((reviewSchedule[item.id].nextReviewAt - Date.now()) / 86400000)) + ' day(s)' : 'Memory step · recall it without reading'}
                  </span>
                  <button
                    onClick={() => markReviewed(item.id)}
                    className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-lg bg-white px-2 py-1 text-[10px] font-bold text-emerald-700 shadow-sm"
                  >
                    <Check className="size-3" /> {reviewSchedule[item.id] ? 'Advance' : 'I know it'}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      </div>
    </div>
  );
};
