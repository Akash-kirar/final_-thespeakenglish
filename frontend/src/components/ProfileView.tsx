import React, { useEffect, useState } from 'react';
import { 
  Settings, 
  BookOpen, 
  Flame, 
  Star, 
  Target, 
  Bookmark, 
  Bell, 
  Volume2, 
  Crown, 
  HelpCircle, 
  ChevronRight, 
  LogOut, 
  Sparkles,
  ArrowRight,
  GraduationCap,
  Calendar,
  Clock,
  Check,
  X,
  Sun,
  Moon,
  Monitor,
} from 'lucide-react';
import { BrandWordmark, SpeaklyLogo } from './SpeaklyLogo';
import { AkashAvatar } from './Assets';
import { UserProfile, ScreenId } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  onNavigate: (screen: ScreenId) => void;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  currentMode?: 'light' | 'dark' | 'system';
  onChangeMode?: (mode: 'light' | 'dark' | 'system') => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ 
  profile, 
  onNavigate,
  onUpdateProfile,
  currentMode = 'light',
  onChangeMode
}) => {
  const [activeMode, setActiveMode] = useState<'light' | 'dark' | 'system'>(currentMode);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  useEffect(() => setActiveMode(currentMode), [currentMode]);

  const handleModeChange = (newMode: 'light' | 'dark' | 'system') => {
    setActiveMode(newMode);
    if (onChangeMode) {
      onChangeMode(newMode);
    }
  };

  return (
    <div id="profile-view-container" className="learning-page flex flex-col lg:grid lg:grid-cols-2 lg:content-start lg:items-start lg:gap-y-2 min-h-screen bg-[#f8faff] pb-20 animate-fadeIn">
      {/* Top Header */}
      <header className="col-span-full px-5 pt-3 pb-2 flex items-center justify-between">
        <div className="md:hidden"><SpeaklyLogo size="md" onClick={() => onNavigate('home')} /></div>
        <span className="hidden md:block text-2xl font-extrabold text-slate-900">Profile</span>

        <button 
          id="profile-settings-btn"
          onClick={() => alert("Settings:\n• Account: akashkirar541@gmail.com\n• Audio Engine: Google GenAI Live API\n• App Version: TheSpeakEnglish v2.4.0")}
          className="p-2 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* Profile Hero */}
      <section className="px-5 pt-2 pb-3 flex flex-col items-center text-center relative">
        {/* Akash Avatar */}
        <div className="relative mt-2">
          <AkashAvatar size={96} className="ring-4 ring-blue-500/20 shadow-lg" />
          <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center ring-2 ring-white">
            <GraduationCap className="w-4 h-4" />
          </div>
        </div>

        <h1 className="text-xl font-black text-slate-900 mt-2.5 leading-tight">
          {profile.name}
        </h1>
        <p className="text-xs text-slate-500 font-semibold mt-0.5">
          {profile.email} • {profile.level} Intermediate
        </p>

        {/* Daily Practice Badge */}
        <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[11px] font-bold px-3 py-1 rounded-full border border-blue-100 mt-2">
          <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
          <span>Daily Practice Member</span>
        </div>
      </section>

      {/* 3 Stats in Unified Card */}
      <section className="px-5 mt-2 self-stretch lg:self-center">
        <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] grid grid-cols-3 gap-2 divide-x divide-slate-100">
          {/* Stat 1 */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
              <BookOpen className="w-4 h-4 stroke-[2.4]" />
            </div>
            <span className="text-lg font-black text-slate-900 leading-none">{profile.lessonsCompleted}</span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">Lessons</span>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col items-center justify-center text-center pl-2">
            <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center mb-1">
              <Flame className="w-4 h-4 fill-current" />
            </div>
            <span className="text-lg font-black text-slate-900 leading-none">{profile.streakDays}</span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">Days Streak</span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col items-center justify-center text-center pl-2">
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mb-1">
              <Star className="w-4 h-4 fill-current" />
            </div>
            <span className="text-lg font-black text-slate-900 leading-none">
              {Number.isFinite(profile.avgScore) ? profile.avgScore.toFixed(1) : '8.5'}
            </span>
            <span className="text-[10px] text-slate-400 font-medium mt-0.5">Avg Score</span>
          </div>
        </div>
      </section>

      {/* My Learning Section */}
      <section className="px-5 mt-4">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-black text-slate-900">My Learning</h2>
          <button 
            onClick={() => onNavigate('goals')}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
          >
            <span>Edit Goals</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="bg-white rounded-3xl p-2 border border-slate-100 shadow-[0_3px_15px_rgba(0,0,0,0.02)] space-y-1">
          {/* Row 1: Daily Goal */}
          <div 
            onClick={() => onNavigate('goals')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Target className="w-4 h-4 stroke-[2.4]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900">Daily Goal</h3>
                <span className="text-[11px] font-bold text-emerald-600">70% done</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">15 mins / day</p>
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-1.5">
                <div className="bg-emerald-500 h-full rounded-full w-[70%]" />
              </div>
            </div>
          </div>

          {/* Row 2: Current Course */}
          <div 
            onClick={() => onNavigate('course')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Workplace Communication</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Lesson 3 of 8 in progress</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>

          {/* Row 3: Saved Scenarios */}
          <div 
            onClick={() => onNavigate('scenarios')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                <Bookmark className="w-4 h-4 stroke-[2.4]" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Saved Scenarios</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">4 scenarios saved for offline</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>
        </div>
      </section>

      {/* Profile Section with 4 Items */}
      <section id="profile-main-section" className="px-5 mt-4">
        <h2 className="text-sm font-black text-slate-900 mb-2.5">Profile</h2>

        <div className="bg-white rounded-3xl p-2 border border-slate-100 shadow-[0_3px_15px_rgba(0,0,0,0.02)] space-y-1">
          {/* 1. My Plan */}
          <div 
            id="profile-my-plan-row"
            onClick={() => onNavigate('goals')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition">
                <Calendar className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">My Plan</h3>
                <p className="text-xs text-slate-400 font-medium leading-tight mt-0.5">Set goals and track your learning</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* 2. Saved Lessons */}
          <div 
            id="profile-saved-lessons-row"
            onClick={() => onNavigate('course')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 group-hover:bg-purple-100 transition">
                <Bookmark className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">Saved Lessons</h3>
                <p className="text-xs text-slate-400 font-medium leading-tight mt-0.5">Access your favorite lessons</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* 3. Practice History */}
          <div 
            id="profile-practice-history-row"
            onClick={() => onNavigate('progress')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-100 transition">
                <Clock className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">Practice History</h3>
                <p className="text-xs text-slate-400 font-medium leading-tight mt-0.5">View your past practice sessions</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
          </div>

          {/* 4. Settings */}
          <div 
            id="profile-settings-row"
            onClick={() => setShowSettingsModal(true)}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between group active:scale-98"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-slate-200 transition">
                <Settings className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-tight">Settings</h3>
                <p className="text-xs text-slate-400 font-medium leading-tight mt-0.5">Customize your experience</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 stroke-[2.2] group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>
      </section>

      {/* Settings & Preferences Section */}
      <section className="px-5 mt-4">
        <h2 className="text-sm font-black text-slate-900 mb-2.5">Settings & Preferences</h2>

        <div className="bg-white rounded-3xl p-2 border border-slate-100 shadow-[0_3px_15px_rgba(0,0,0,0.02)] space-y-1">
          {/* Practice Reminders */}
          <div className="p-3 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Practice Reminders</h3>
                <p className="text-[11px] text-slate-400">Daily notifications at 7:00 PM</p>
              </div>
            </div>
            <button
              onClick={() => setRemindersEnabled(!remindersEnabled)}
              className={`w-11 h-6 rounded-full p-1 transition-colors ${
                remindersEnabled ? 'bg-blue-600' : 'bg-slate-300'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                remindersEnabled ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* AI Voice */}
          <div 
            onClick={() => onNavigate('partner')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <Volume2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">AI Voice</h3>
                <p className="text-[11px] text-slate-400">Elena (US Natural Accent)</p>
              </div>
            </div>
            <span className="text-xs font-bold text-blue-600 flex items-center gap-1">
              Elena <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Learning Level */}
          <div 
            onClick={() => {
              const next = profile.level === 'B1' ? 'B2' : profile.level === 'B2' ? 'C1' : 'B1';
              onUpdateProfile({ level: next });
            }}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Crown className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Learning Level</h3>
                <p className="text-[11px] text-slate-400">Tap to toggle level</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              {profile.level} Intermediate <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>

          {/* Help & Support */}
          <div 
            onClick={() => alert("TheSpeakEnglish Support:\nContact us at: support@thespeakenglish.app\nUser ID: akashkirar541@gmail.com")}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Help & Support</h3>
                <p className="text-[11px] text-slate-400">FAQ, Community & Support</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </div>

          {/* Change Mode Row */}
          <div 
            id="settings-change-mode-row"
            onClick={() => handleModeChange(activeMode === 'light' ? 'dark' : activeMode === 'dark' ? 'system' : 'light')}
            className="p-3 rounded-2xl hover:bg-slate-50 transition cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                {activeMode === 'dark' ? <Moon className="w-4 h-4" /> : activeMode === 'system' ? <Monitor className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">Change Mode</h3>
                <p className="text-[11px] text-slate-400">
                  {activeMode === 'system' ? 'System mode active' : activeMode === 'dark' ? 'Dark Mode active' : 'Light Mode active'}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-indigo-600 flex items-center gap-1">
              {activeMode === 'system' ? 'System' : activeMode === 'dark' ? 'Dark' : 'Light'} <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </section>

      {/* Change Mode Section */}
      <section id="profile-change-mode-section" className="px-5 mt-4">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-black text-slate-900">Change Mode</h2>
          <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
            {activeMode === 'system' ? 'System Active' : activeMode === 'dark' ? 'Dark Active' : 'Light Active'}
          </span>
        </div>

        <div className="bg-white rounded-3xl p-3 border border-slate-100 shadow-[0_3px_15px_rgba(0,0,0,0.02)] space-y-2.5">
          <div className="grid grid-cols-3 gap-2.5">
            {/* Light Mode Card */}
            <div 
              id="mode-card-light"
              onClick={() => handleModeChange('light')}
              className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center group ${
                activeMode === 'light'
                  ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                  : 'border-slate-100 bg-slate-50/60 hover:border-slate-200 hover:bg-slate-100/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 transition-transform group-hover:scale-105 ${
                activeMode === 'light'
                  ? 'bg-amber-400 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200'
              }`}>
                <Sun className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-black text-slate-900">Light Mode</span>
              <span className="text-[10px] text-slate-400 font-medium mt-0.5">Clear & bright</span>
              {activeMode === 'light' && (
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-blue-600">
                  <Check className="w-3 h-3 stroke-[2.5]" /> Active
                </span>
              )}
            </div>

            <div 
              id="mode-card-system"
              onClick={() => handleModeChange('system')}
              className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center group ${
                activeMode === 'system'
                  ? 'border-violet-500 bg-violet-50/70 shadow-sm'
                  : 'border-slate-100 bg-slate-50/60 hover:border-slate-200 hover:bg-slate-100/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 transition-transform group-hover:scale-105 ${
                activeMode === 'system' ? 'bg-violet-600 text-white shadow-sm' : 'bg-white text-slate-600 border border-slate-200'
              }`}>
                <Monitor className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-xs font-black text-slate-900">System</span>
              <span className="text-[10px] text-slate-400 font-medium mt-0.5">Match device</span>
              {activeMode === 'system' && (
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-violet-600"><Check className="w-3 h-3 stroke-[2.5]" /> Active</span>
              )}
            </div>

            {/* Dark Mode Card */}
            <div 
              id="mode-card-dark"
              onClick={() => handleModeChange('dark')}
              className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-200 flex flex-col items-center text-center group ${
                activeMode === 'dark'
                  ? 'border-indigo-600 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-100 bg-slate-50/60 hover:border-slate-200 hover:bg-slate-100/50'
              }`}
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 transition-transform group-hover:scale-105 ${
                activeMode === 'dark'
                  ? 'bg-indigo-500 text-white shadow-sm'
                  : 'bg-slate-800 text-slate-200'
              }`}>
                <Moon className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className={`text-xs font-black ${activeMode === 'dark' ? 'text-white' : 'text-slate-900'}`}>
                Dark Mode
              </span>
              <span className="text-[10px] text-slate-400 font-medium mt-0.5">
                Eye-comfort dark
              </span>
              {activeMode === 'dark' && (
                <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-400">
                  <Check className="w-3 h-3 stroke-[2.5]" /> Active
                </span>
              )}
            </div>
          </div>

          {/* Quick Toggle Row inside the section */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span className="text-xs font-semibold text-slate-700">Auto Theme Switching</span>
            </div>
            <button
              onClick={() => handleModeChange(activeMode === 'system' ? 'light' : 'system')}
              className={`w-11 h-6 rounded-full p-1 transition-colors ${
                activeMode === 'system' ? 'bg-indigo-600' : 'bg-slate-300'
              }`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                activeMode === 'system' ? 'translate-x-5' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </section>

      {/* TheSpeakEnglish Premium Upgrade Banner */}
      <section className="px-5 mt-5">
        <div 
          id="premium-upgrade-card"
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-5 shadow-lg shadow-blue-500/15"
        >
          <div className="flex items-center gap-2 mb-1.5">
            <Crown className="w-5 h-5 text-amber-300 fill-amber-300" />
            <span className="inline-flex flex-wrap items-center gap-2 text-xs font-extrabold text-amber-200">
              <BrandWordmark className="rounded-md bg-white px-2 py-1" /> Premium
            </span>
          </div>

          <h3 className="text-base font-black text-white leading-tight">
            Unlock Unlimited AI Practice
          </h3>
          <p className="text-xs text-blue-100 font-normal mt-1 leading-relaxed">
            Get unlimited conversation time, instant feedback, and advanced scenarios.
          </p>

          <button
            id="upgrade-now-btn"
            onClick={() => setShowUpgradeModal(true)}
            className="mt-3.5 bg-white text-blue-600 hover:bg-blue-50 font-extrabold text-xs px-4 py-2.5 rounded-full shadow-md transition flex items-center gap-1.5 active:scale-95"
          >
            <span>Upgrade Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Log Out Button */}
      <div className="px-5 mt-5 text-center self-center">
        <button
          onClick={() => onNavigate('onboarding_welcome')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-500 hover:text-rose-600 transition p-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Switch Account or View Onboarding</span>
        </button>
      </div>

      {/* Settings Modal */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl animate-scaleUp text-left">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center">
                  <Settings className="w-4 h-4 stroke-[2.4]" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900 leading-tight">Settings</h3>
                  <p className="text-[11px] text-slate-400">Customize your experience</p>
                </div>
              </div>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Settings Options */}
            <div className="py-3 space-y-3 text-xs">
              <div>
                <span className="font-bold text-slate-700 block mb-1">Account & Sync</span>
                <div className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 block">{profile.name}</span>
                    <span className="text-[11px] text-slate-400">{profile.email}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                    Active
                  </span>
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-700 block mb-1">Practice Pace</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {['Casual (10m)', 'Regular (15m)', 'Intensive (30m)'].map((pace, idx) => (
                    <button
                      key={pace}
                      onClick={() => onUpdateProfile({ dailyGoalMins: (idx + 1) * 10 })}
                      className={`p-2 rounded-xl border text-[10px] font-bold text-center transition ${
                        idx === 1 
                          ? 'bg-blue-50 border-blue-400 text-blue-700' 
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {pace}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="font-bold text-slate-700 block mb-1">Audio Quality & Engine</span>
                <div className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Native AI Speech Synthesizer</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1 text-[11px]">
                    <Check className="w-3.5 h-3.5 stroke-[3]" /> Enabled
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowSettingsModal(false)}
              className="w-full bg-slate-900 hover:bg-black text-white font-bold text-xs py-3 rounded-2xl active:scale-98 transition mt-1"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl animate-scaleUp text-center">
            <div className="w-14 h-14 rounded-3xl bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-3">
              <Crown className="w-8 h-8 fill-amber-400" />
            </div>
            <h3 className="text-lg font-black text-slate-900"><BrandWordmark /> Premium</h3>
            <p className="text-xs text-slate-500 mt-1">
              Empowering Akash with unlimited voice practice powered by Gemini Live API.
            </p>
            <div className="my-4 p-3 bg-blue-50 rounded-2xl text-left text-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-700">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Unlimited daily voice conversations</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>Real-time grammar & pronunciation analysis</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>All 50+ professional workplace scenarios</span>
              </div>
            </div>
            <button
              onClick={() => {
                alert("Premium activated successfully! Enjoy unlimited AI practice.");
                setShowUpgradeModal(false);
              }}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-sm py-3 rounded-2xl shadow-md active:scale-98 transition mb-2"
            >
              Activate 7-Day Free Trial
            </button>
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600"
            >
              Maybe Later
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
