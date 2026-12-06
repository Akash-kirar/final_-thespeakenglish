import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Briefcase, 
  Users, 
  PhoneCall, 
  Presentation, 
  Plane, 
  HeartHandshake, 
  Flame, 
  ChevronRight, 
  Lightbulb, 
  Sparkles,
  GraduationCap,
  Home
} from 'lucide-react';
import { scenariosList } from '../data/mockData';
import { ScenarioItem } from '../types';
import { conversationPhoto } from '../assets/people';

interface ScenarioViewProps {
  onBack: () => void;
  onSelectScenario: (scenario: ScenarioItem) => void;
  onSurpriseMe: () => void;
}

export const ScenarioView: React.FC<ScenarioViewProps> = ({ 
  onBack, 
  onSelectScenario,
  onSurpriseMe
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Work' | 'Education' | 'Daily Life'>('All');

  const filteredScenarios = scenariosList.filter(s => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Daily Life') return s.category === 'Daily Life' || s.category === 'Travel';
    return s.category === activeCategory;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return Briefcase;
      case 'Users': return Users;
      case 'PhoneCall': return PhoneCall;
      case 'Presentation': return Presentation;
      case 'Plane': return Plane;
      case 'HeartHandshake': return HeartHandshake;
      default: return Briefcase;
    }
  };

  return (
    <div id="choose-scenario-container" className="learning-page flex flex-col min-h-screen bg-[#f8faff] pb-16 animate-fadeIn">
      {/* Top Header */}
      <header className="px-5 pt-3 pb-1 flex items-center justify-between">
        <button 
          id="scenario-back-btn"
          onClick={onBack} 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>
      </header>

      <section className="mx-5 mb-3 grid grid-cols-[1.35fr_1fr] items-stretch overflow-hidden rounded-3xl bg-[#15233d] text-white">
        <div className="self-center px-5 py-7 lg:p-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
            Choose a Scenario
          </h1>
          <p className="max-w-sm text-xs sm:text-sm text-slate-200 font-medium mt-2 leading-relaxed">
            Practice real-life conversations and build your confidence.
          </p>
        </div>

        <div className="relative min-h-32 lg:min-h-52">
          <img src={conversationPhoto} alt="" className="absolute inset-0 size-full object-cover" />
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'All', label: 'All', icon: null },
          { id: 'Work', label: 'Work', icon: Briefcase },
          { id: 'Education', label: 'Education', icon: GraduationCap },
          { id: 'Daily Life', label: 'Daily Life', icon: Home },
        ].map((pill) => {
          const isSelected = activeCategory === pill.id;
          const Icon = pill.icon;
          return (
            <button
              key={pill.id}
              id={`scenario-tab-${pill.id.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(pill.id as any)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold transition whitespace-nowrap ${
                isSelected 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200/80'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5" />}
              <span>{pill.label}</span>
            </button>
          );
        })}
      </div>

      {/* Scenario Cards List */}
      <div className="px-5 mt-3 grid gap-3 md:grid-cols-2">
        {filteredScenarios.map((scen) => {
          const IconComponent = getIcon(scen.iconName);
          return (
            <button
              key={scen.id}
              id={`scenario-card-${scen.id}`}
              onClick={() => onSelectScenario(scen)}
              className="text-left bg-white rounded-3xl p-4 lg:p-6 border border-slate-100/90 shadow-[0_3px_15px_rgba(0,0,0,0.03)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:border-blue-200 transition cursor-pointer flex items-center gap-3.5 group"
            >
              {/* Category Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${scen.bgGrad} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                <IconComponent className={`w-6 h-6 ${scen.iconColor}`} />
              </div>

              {/* Title & Subtitle */}
              <div className="flex-1 min-w-0">
                {scen.popular && (
                  <div className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-full mb-1">
                    <Flame className="w-3 h-3 fill-rose-500 text-rose-500" />
                    <span>Popular</span>
                  </div>
                )}
                <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {scen.title}
                </h3>
                <p className="text-xs text-slate-400 font-normal leading-snug mt-0.5 line-clamp-2">
                  {scen.description}
                </p>
              </div>

              {/* Chevron Arrow */}
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
            </button>
          );
        })}
      </div>

      {/* Bottom Card: Surprise Me */}
      <div className="px-5 mt-5">
        <div 
          id="scenario-surprise-banner"
          className="bg-blue-50/70 border border-blue-100 rounded-3xl p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-extrabold text-slate-900">Not sure where to start?</h4>
              <p className="text-[11px] text-slate-500 mt-0.5">Try a quick practice with AI.</p>
            </div>
          </div>

          <button
            id="surprise-me-btn"
            onClick={onSurpriseMe}
            className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold px-3.5 py-2 rounded-2xl shadow-sm flex items-center gap-1 whitespace-nowrap active:scale-95 transition"
          >
            <span>Surprise Me</span>
            <Sparkles className="w-3 h-3 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};
