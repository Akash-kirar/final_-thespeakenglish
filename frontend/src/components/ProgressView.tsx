import React, { useState } from 'react';
import { 
  ChevronLeft, 
  ChevronDown, 
  BookOpen, 
  Flame, 
  BarChart2, 
  TrendingUp, 
  Lightbulb, 
  ArrowRight, 
  Star, 
  Crown, 
  Award, 
  Target, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { weeklyProgressData } from '../data/mockData';
import { UserProfile } from '../types';

interface ProgressViewProps {
  profile: UserProfile;
  onBack: () => void;
  onKeepGoing: () => void;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ 
  profile, 
  onBack, 
  onKeepGoing 
}) => {
  const [timeRange, setTimeRange] = useState<'Week' | 'Month' | 'All Time'>('Week');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(6); // Sunday by default

  return (
    <div id="my-progress-container" className="learning-page progress-page flex flex-col min-h-screen bg-[#f8faff] pb-20 animate-fadeIn">
      {/* Top Header */}
      <header className="px-5 pt-3 pb-1 flex items-center justify-between">
        <button 
          id="progress-back-btn"
          onClick={onBack} 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <div className="text-center">
          <h1 className="text-lg font-extrabold text-slate-900 leading-tight">My Progress</h1>
          <p className="text-xs text-slate-400 font-medium">Small steps. Big progress!</p>
        </div>

        {/* Dropdown Filter */}
        <div className="relative">
          <button 
            id="time-range-dropdown-btn"
            className="flex items-center gap-1 bg-slate-100/90 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-200"
          >
            <span>{timeRange}</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Segmented Time Control Tabs */}
      <div className="progress-range px-5 mt-3">
        <div className="bg-slate-100/80 p-1 rounded-2xl flex items-center justify-between border border-slate-200/60">
          {(['Week', 'Month', 'All Time'] as const).map((tab) => {
            const isActive = timeRange === tab;
            return (
              <button
                key={tab}
                id={`progress-tab-${tab.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setTimeRange(tab)}
                className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Stats Boxes */}
      <div className="progress-stats px-5 mt-3 grid grid-cols-3 gap-2.5">
        {/* Stat 1: Lessons */}
        <div className="bg-white rounded-3xl p-3.5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col items-center">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5">
            <BookOpen className="w-5 h-5 stroke-[2.2]" />
          </div>
          <span className="text-xl font-black text-slate-900 leading-none">{profile.lessonsCompleted}</span>
          <span className="text-[11px] text-slate-400 font-medium mt-1">Lessons</span>
        </div>

        {/* Stat 2: Streak */}
        <div className="bg-white rounded-3xl p-3.5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col items-center">
          <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mb-1.5">
            <Flame className="w-5 h-5 fill-rose-500" />
          </div>
          <span className="text-xl font-black text-slate-900 leading-none">{profile.streakDays}</span>
          <span className="text-[11px] text-slate-400 font-medium mt-1">Days Streak</span>
        </div>

        {/* Stat 3: Level */}
        <div className="bg-white rounded-3xl p-3.5 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.03)] flex flex-col items-center relative group cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1.5">
            <BarChart2 className="w-5 h-5 stroke-[2.4]" />
          </div>
          <span className="text-xl font-black text-slate-900 leading-none">{profile.level}</span>
          <span className="text-[11px] text-slate-400 font-medium mt-1">Level</span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 absolute top-3 right-2" />
        </div>
      </div>

      {/* Speaking Score Card with Interactive Chart */}
      <section className="progress-chart px-5 mt-4">
        <div 
          id="speaking-score-card"
          className="bg-white rounded-3xl p-5 border border-slate-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-2">
            <div>
              <h2 className="text-base font-black text-slate-900">Speaking Score</h2>
              <p className="text-xs text-slate-400 font-medium">Your speaking skills are improving!</p>
            </div>

            <div className="text-right">
              <div className="text-lg font-black text-slate-900">
                8.5 <span className="text-xs font-semibold text-slate-400">/ 10</span>
              </div>
              <div className="flex items-center justify-end gap-1 text-[11px] font-bold text-emerald-600">
                <TrendingUp className="w-3 h-3" />
                <span>+1.2 this week</span>
              </div>
            </div>
          </div>

          {/* SVG Line & Area Chart matching screenshot */}
          <div className="relative w-full h-44 lg:h-64 mt-4">
            <svg viewBox="0 0 320 160" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="scoreAreaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Dotted Grid lines */}
              {[10, 8, 6, 4, 2, 0].map((val, idx) => {
                const y = 14 + idx * 24;
                return (
                  <g key={val}>
                    <text x="14" y={y + 3} fill="#94A3B8" fontSize="8" fontWeight="500">
                      {val}
                    </text>
                    <line
                      x1="26"
                      y1={y}
                      x2="305"
                      y2={y}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                    />
                  </g>
                );
              })}

              {/* Area path */}
              <path
                d="M 38,135 L 82,122 L 126,108 L 170,98 L 214,80 L 258,68 L 300,50 L 300,135 Z"
                fill="url(#scoreAreaGradient)"
              />

              {/* Smooth Blue Trajectory Line */}
              <path
                d="M 38,135 L 82,122 L 126,108 L 170,98 L 214,80 L 258,68 L 300,50"
                fill="none"
                stroke="#2563EB"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Points on days */}
              {[
                { x: 38, y: 135, day: 'Mon', score: 2.1 },
                { x: 82, y: 122, day: 'Tue', score: 3.4 },
                { x: 126, y: 108, day: 'Wed', score: 4.8 },
                { x: 170, y: 98, day: 'Thu', score: 5.2 },
                { x: 214, y: 80, day: 'Fri', score: 6.5 },
                { x: 258, y: 68, day: 'Sat', score: 7.3 },
                { x: 300, y: 50, day: 'Sun', score: 8.5 },
              ].map((pt, i) => (
                <g key={i} className="cursor-pointer" onClick={() => setHoveredPoint(i)}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={hoveredPoint === i ? "6" : "4.5"}
                    fill="#2563EB"
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                    className="transition-all duration-200"
                  />
                  <text x={pt.x - 7} y="152" fill="#64748B" fontSize="8" fontWeight="600">
                    {pt.day}
                  </text>
                </g>
              ))}

              {/* Floating Pill Pin on Sunday: 8.5 */}
              <g transform="translate(284, 25)">
                <rect x="0" y="0" width="32" height="18" rx="6" fill="#2563EB" />
                <polygon points="16,18 12,23 20,18" fill="#2563EB" />
                <text x="7" y="12" fill="#FFFFFF" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
                  8.5
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* Tip Banner */}
      <section className="progress-tip px-5 mt-4">
        <div className="bg-blue-50/70 border border-blue-100 rounded-3xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-blue-500 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900 leading-tight">You're improving steadily!</h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                Keep practicing daily to reach the next level.
              </p>
            </div>
          </div>

          <button 
            onClick={() => alert("Practice tip: Dedicate 5 minutes each morning to shadow Elena's pronunciation!")}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 whitespace-nowrap pl-1"
          >
            <span>View Tips</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="progress-awards px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-black text-slate-900">Achievements</h3>
          <button 
            onClick={() => alert("All Achievements:\n★ First Lesson (Unlocked)\n★ 3 Day Streak (Unlocked)\n★ 10 Lessons (Unlocked)\n★ Confident Speaker (Unlocked)\n★ 30-Day Master (In Progress)")}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 4 Circular Achievement Badges */}
        <div className="grid grid-cols-4 gap-2">
          {/* Badge 1: First Lesson */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 p-0.5 shadow-md flex items-center justify-center mb-1.5">
              <div className="w-full h-full rounded-full bg-amber-50 flex items-center justify-center">
                <Star className="w-7 h-7 text-amber-500 fill-amber-400" />
              </div>
            </div>
            <h5 className="text-[11px] font-extrabold text-slate-900 leading-tight">First Lesson</h5>
            <span className="text-[9px] text-slate-400 font-medium">Completed</span>
          </div>

          {/* Badge 2: 3 Day Streak */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-rose-500 to-orange-400 p-0.5 shadow-md flex items-center justify-center mb-1.5">
              <div className="w-full h-full rounded-full bg-rose-50 flex items-center justify-center">
                <Flame className="w-7 h-7 text-rose-500 fill-rose-500" />
              </div>
            </div>
            <h5 className="text-[11px] font-extrabold text-slate-900 leading-tight">3 Day Streak</h5>
            <span className="text-[9px] text-slate-400 font-medium">Keep it up!</span>
          </div>

          {/* Badge 3: 10 Lessons */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-400 p-0.5 shadow-md flex items-center justify-center mb-1.5">
              <div className="w-full h-full rounded-full bg-amber-50 flex items-center justify-center">
                <Crown className="w-7 h-7 text-amber-500 fill-amber-400" />
              </div>
            </div>
            <h5 className="text-[11px] font-extrabold text-slate-900 leading-tight">10 Lessons</h5>
            <span className="text-[9px] text-slate-400 font-medium">Well done!</span>
          </div>

          {/* Badge 4: Confident Speaker */}
          <div className="flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-400 p-0.5 shadow-md flex items-center justify-center mb-1.5">
              <div className="w-full h-full rounded-full bg-purple-50 flex items-center justify-center">
                <Star className="w-7 h-7 text-purple-600 fill-purple-400" />
              </div>
            </div>
            <h5 className="text-[11px] font-extrabold text-slate-900 leading-tight">Confident Speaker</h5>
            <span className="text-[9px] text-slate-400 font-medium">You're growing!</span>
          </div>
        </div>
      </section>

      {/* Floating Next Goal Card */}
      <section className="progress-goal px-5 mt-6">
        <div 
          id="next-goal-card"
          className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-4 text-white shadow-lg shadow-blue-500/15 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center flex-shrink-0">
              <Target className="w-6 h-6 text-white stroke-[2.4]" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-200 block">Next Goal</span>
              <h4 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                Complete 30 lessons this week
              </h4>
            </div>
          </div>

          <button
            id="keep-going-btn"
            onClick={onKeepGoing}
            className="bg-white text-blue-600 hover:bg-blue-50 font-extrabold text-xs px-3.5 py-2 rounded-2xl shadow-sm flex items-center gap-1 whitespace-nowrap active:scale-95 transition"
          >
            <span>Keep Going</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
