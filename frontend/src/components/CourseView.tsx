import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Heart, 
  Bookmark, 
  Play, 
  Lock, 
  CheckCircle, 
  Users, 
  ArrowRight,
  Sparkles,
  MessageCircle,
  BarChart,
  Star,
  Target,
  ChevronRight
} from 'lucide-react';
import { courseLessons } from '../data/mockData';
import { LessonItem } from '../types';
import { conversationPhoto, learnerPhoto, teacherPhoto } from '../assets/people';

interface CourseViewProps {
  onBack: () => void;
  onStartLesson: (lesson: LessonItem) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({ onBack, onStartLesson }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [activeLesson, setActiveLesson] = useState<LessonItem>(courseLessons[0]);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  return (
    <div id="course-view-container" className="learning-page course-page flex flex-col min-h-screen bg-[#f8faff] pb-16 animate-fadeIn">
      {/* Top Header */}
      <header className="px-5 py-3.5 bg-white/80 backdrop-blur-md sticky top-0 z-30 border-b border-slate-100 flex items-center justify-between">
        <button 
          id="course-back-btn"
          onClick={onBack} 
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-700 transition"
          aria-label="Back"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
        </button>

        <div className="flex items-center gap-2">
          <button 
            id="course-like-btn"
            onClick={() => setIsLiked(!isLiked)} 
            className={`p-2 rounded-full transition ${isLiked ? 'text-rose-500 bg-rose-50' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button 
            id="course-save-btn"
            onClick={() => setIsSaved(!isSaved)} 
            className={`p-2 rounded-full transition ${isSaved ? 'text-blue-600 bg-blue-50' : 'text-slate-600 hover:bg-slate-100'}`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </header>

      {/* Course Headline & Video Preview Hero */}
      <section className="course-intro px-5 pt-3 pb-2">
        <div className="grid grid-cols-12 gap-3 items-start">
          <div className="col-span-7 flex flex-col">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
              SPEAKING COURSE
            </span>
            <h1 className="text-xl sm:text-2xl lg:text-4xl font-black text-slate-900 leading-tight mt-1">
              Workplace<br />Communication
            </h1>
            <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1.5">
              Learn to speak confidently in professional settings.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded-lg">
                <Play className="w-2.5 h-2.5 fill-current" /> 8 Lessons
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded-lg">
                <BarChart className="w-2.5 h-2.5" /> Beginner
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-1 rounded-lg">
                💼 Real-life
              </span>
            </div>
          </div>

          {/* Course preview */}
          <div className="col-span-5 relative">
            <div 
              onClick={() => setIsPlayingVideo(!isPlayingVideo)}
              className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-slate-800 cursor-pointer group"
            >
              <img 
                src={conversationPhoto}
                alt="English conversation practice"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

              {/* Centered Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 text-blue-600 fill-blue-600 ml-0.5" />
                </div>
              </div>

              {/* Handwritten video text overlay */}
              <div className="absolute bottom-2.5 right-2 left-2 text-right">
                <span className="font-handwriting text-xs text-white font-bold leading-tight drop-shadow-md">
                  Speak for a Better Career
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Banner */}
      <section className="course-encouragement px-5 mt-3">
        <div className="bg-emerald-50/70 border border-emerald-100 rounded-3xl p-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-800 leading-snug">
                Finish all lessons to <span className="text-emerald-700">speak confidently</span> at work!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 pl-2">
            <div className="flex -space-x-2">
              <img className="w-6 h-6 rounded-full ring-2 ring-white object-cover" src={learnerPhoto} alt="" />
              <img className="w-6 h-6 rounded-full ring-2 ring-white object-cover" src={teacherPhoto} alt="" />
            </div>
            <span className="text-[10px] font-bold text-slate-500 whitespace-nowrap">10k+</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </section>

      {/* Lesson List */}
      <section className="course-lessons px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-black text-slate-900">Lesson List</h2>
          <button 
            onClick={() => alert("All 8 lessons: 1. Introducing Yourself, 2. Talking About Your Work, 3. Joining a Meeting, 4. Giving Opinions, 5. Handling Disagreements, 6. Presenting Data, 7. Negotiation, 8. Summary Pitch")}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-0.5"
          >
            <span>See All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {courseLessons.map((lesson) => {
            const isFirst = lesson.id === 1;
            return (
              <div
                key={lesson.id}
                id={`lesson-item-${lesson.id}`}
                onClick={() => {
                  if (!lesson.locked) {
                    onStartLesson(lesson);
                  } else {
                    alert(`Lesson ${lesson.id} will unlock once you complete Lesson 1 or upgrade to Premium!`);
                  }
                }}
                className={`p-3.5 rounded-3xl border transition-all flex items-center gap-3.5 cursor-pointer ${
                  isFirst
                    ? 'bg-blue-50/70 border-blue-200 shadow-sm'
                    : 'bg-white hover:bg-slate-50 border-slate-100 opacity-90'
                }`}
              >
                {/* Number Circle */}
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-sm flex-shrink-0 ${
                  isFirst ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {lesson.id}
                </div>

                {/* Lesson Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {lesson.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400 font-medium">
                    <span>{lesson.duration}</span>
                    <span>•</span>
                    <span>{lesson.type}</span>
                  </div>
                </div>

                {/* Action Icon */}
                {isFirst ? (
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs">
                    <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Start Lesson 1 Sticky Action Button */}
      <div className="course-start px-5 mt-6">
        <button
          id="course-start-lesson-btn"
          onClick={() => onStartLesson(courseLessons[0])}
          className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-98 transition"
        >
          <span>Start Lesson 1</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 3 Value Pillars at Bottom */}
      <div className="course-highlights px-5 mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="flex flex-col items-center p-2">
          <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-1">
            <MessageCircle className="w-4 h-4 fill-current" />
          </div>
          <span className="text-[10px] font-bold text-slate-600 leading-tight">Real Conversations</span>
        </div>

        <div className="flex flex-col items-center p-2">
          <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-1">
            <BarChart className="w-4 h-4" />
          </div>
          <span className="text-[10px] font-bold text-slate-600 leading-tight">Build Confidence</span>
        </div>

        <div className="flex flex-col items-center p-2">
          <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-1">
            <Star className="w-4 h-4 fill-current" />
          </div>
          <span className="text-[10px] font-bold text-slate-600 leading-tight">Better Opportunities</span>
        </div>
      </div>
    </div>
  );
};
