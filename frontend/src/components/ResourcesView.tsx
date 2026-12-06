import React, { useMemo, useState } from 'react';
import { Bookmark, BookmarkCheck, BookOpen, ChevronLeft, ChevronRight, Headphones, MessageSquare, Mic, Newspaper, Play, Sparkles, Video, Volume2, X } from 'lucide-react';
import { UserProfile } from '../types';

type ResourceKind = 'Watch' | 'News' | 'Podcast' | 'Listen' | 'Speak' | 'Read' | 'Grammar' | 'Phrases';

interface ResourceItem {
  id: string;
  kind: ResourceKind;
  title: string;
  summary: string;
  level: string;
  minutes: string;
  prompt: string;
  transcript: string;
  color: string;
}

const resources: ResourceItem[] = [
  { id: 'morning-small-talk', kind: 'Watch', title: 'Morning small talk', summary: 'A short video-style lesson for starting natural conversations.', level: 'Beginner', minutes: '4 min', prompt: 'Ask a colleague about their morning, then share one detail about yours.', transcript: 'Good morning! How is your day going so far? I had a quiet start and I am ready for a productive day.', color: 'from-sky-500 to-blue-700' },
  { id: 'world-briefing', kind: 'News', title: 'World briefing: cleaner city travel', summary: 'Read a simple news story, learn useful phrases, then share your opinion.', level: 'Intermediate', minutes: '6 min', prompt: 'Give your opinion using: In my view, this could help because...', transcript: 'Cities around the world are testing cleaner public transport. Supporters say it can reduce noise, pollution, and travel costs for residents.', color: 'from-indigo-500 to-violet-700' },
  { id: 'shadowing-clear-r', kind: 'Listen', title: 'Shadowing: clear R sounds', summary: 'Listen, repeat, and build smoother pronunciation one sentence at a time.', level: 'All levels', minutes: '5 min', prompt: 'Repeat three times: I am ready to review the report.', transcript: 'I am ready to review the report. Could you share the most important results with me?', color: 'from-emerald-500 to-teal-700' },
  { id: 'restaurant-roleplay', kind: 'Speak', title: 'Restaurant role-play', summary: 'Order food, ask polite questions, and respond naturally to the server.', level: 'Beginner', minutes: '7 min', prompt: 'Start with: Hi, could I see the menu, please?', transcript: 'Welcome. Are you ready to order? Yes, I would like the vegetable pasta, please. Could I have it without cheese?', color: 'from-amber-500 to-orange-700' },
  { id: 'email-updates', kind: 'Read', title: 'Write clear work updates', summary: 'Read a short professional update and reuse its useful sentence patterns.', level: 'Intermediate', minutes: '5 min', prompt: 'Say: I wanted to share a quick update on the project.', transcript: 'I wanted to share a quick update on the project. We completed the first stage and are preparing the next review.', color: 'from-rose-500 to-pink-700' },
  { id: 'job-interview-video', kind: 'Watch', title: 'Answer “Tell me about yourself”', summary: 'A guided video lesson for a confident, focused interview introduction.', level: 'Intermediate', minutes: '8 min', prompt: 'Give a 30-second answer about your skills and goals.', transcript: 'Thank you for the opportunity. I enjoy solving problems, learning quickly, and working with people to reach a shared goal.', color: 'from-cyan-500 to-blue-700' },
  { id: 'science-news', kind: 'News', title: 'Science news: better sleep habits', summary: 'Discuss a practical news topic with useful health and routine vocabulary.', level: 'Intermediate', minutes: '6 min', prompt: 'Use the phrase: One change I would try is...', transcript: 'Researchers say a regular bedtime can help people feel more focused during the day. Small habits often create meaningful improvements.', color: 'from-purple-500 to-indigo-700' },
  { id: 'phone-call-listening', kind: 'Listen', title: 'Phone call listening practice', summary: 'Follow a realistic call, catch the key details, and practise your reply.', level: 'Intermediate', minutes: '5 min', prompt: 'Confirm details with: Let me make sure I understood correctly.', transcript: 'The meeting has moved to Thursday at three o’clock. Please bring the latest project notes and your questions.', color: 'from-teal-500 to-cyan-700' },
  { id: 'travel-checkin', kind: 'Speak', title: 'Hotel check-in', summary: 'Practise a complete travel conversation from booking to room requests.', level: 'Beginner', minutes: '7 min', prompt: 'Ask: Is breakfast included with my room?', transcript: 'Hello, I have a reservation under my name. Certainly. May I see your passport, please?', color: 'from-orange-500 to-red-600' },
  { id: 'book-club', kind: 'Read', title: 'Book club conversation', summary: 'Read a short review and learn how to express an opinion about a book.', level: 'All levels', minutes: '5 min', prompt: 'Say: What I liked most was...', transcript: 'The story was easy to follow, but the characters felt realistic. What I liked most was the hopeful ending.', color: 'from-fuchsia-500 to-purple-700' },
  { id: 'podcast-daily-routine', kind: 'Podcast', title: 'Podcast: A better morning routine', summary: 'A relaxed English story about habits, energy, and making small changes.', level: 'Beginner', minutes: '8 min', prompt: 'Share one small habit you want to improve and explain why.', transcript: 'On today’s episode, we are talking about morning routines. You do not need a perfect plan. Start with one small habit that helps you feel calm and prepared.', color: 'from-violet-500 to-purple-700' },
  { id: 'podcast-workplace', kind: 'Podcast', title: 'Podcast: Speak up in meetings', summary: 'Learn practical phrases for joining a conversation and sharing an idea.', level: 'Intermediate', minutes: '10 min', prompt: 'Use one phrase: I would like to add something to that idea.', transcript: 'Speaking in meetings can feel difficult at first. Start with a short sentence, then give one reason or example to support your point.', color: 'from-blue-500 to-indigo-700' },
  { id: 'grammar-past-tense', kind: 'Grammar', title: 'Grammar: Tell clear past stories', summary: 'Build confidence with past simple, time markers, and natural story order.', level: 'Beginner', minutes: '6 min', prompt: 'Describe what you did yesterday using first, then, and finally.', transcript: 'Yesterday, I finished my work early. Then I met a friend for coffee. Finally, I went home and prepared dinner.', color: 'from-lime-500 to-emerald-700' },
  { id: 'phrases-agreeing', kind: 'Phrases', title: 'Natural phrases: agree and disagree', summary: 'Sound friendly and clear when you share the same or a different opinion.', level: 'Intermediate', minutes: '5 min', prompt: 'Respond with: I see your point, but I think...', transcript: 'I completely agree with that. I see your point, but I think we should consider another option too.', color: 'from-pink-500 to-rose-700' },
  { id: 'phrases-small-talk', kind: 'Phrases', title: 'Natural phrases: make small talk', summary: 'Use easy conversation openers that feel friendly in any setting.', level: 'All levels', minutes: '4 min', prompt: 'Open a conversation with: How has your week been?', transcript: 'How has your week been? I heard you have been working on a new project. That sounds interesting.', color: 'from-orange-400 to-rose-600' },
];

const resourceIcons = { Watch: Video, News: Newspaper, Podcast: Headphones, Listen: Headphones, Speak: Mic, Read: BookOpen, Grammar: BookOpen, Phrases: MessageSquare };
const filters: Array<'All' | ResourceKind> = ['All', 'Watch', 'News', 'Podcast', 'Listen', 'Speak', 'Read', 'Grammar', 'Phrases'];

export const ResourcesView: React.FC<{ profile: UserProfile; onBack: () => void }> = ({ profile, onBack }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | ResourceKind>('All');
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set(['world-briefing']));
  const [isReading, setIsReading] = useState(false);

  const filteredResources = useMemo(
    () => activeFilter === 'All' ? resources : resources.filter(resource => resource.kind === activeFilter),
    [activeFilter],
  );
  const SelectedResourceIcon = selectedResource ? resourceIcons[selectedResource.kind] : Video;

  const toggleSaved = (id: string) => setSavedIds(previous => {
    const next = new Set(previous);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  });

  const readAloud = (resource: ResourceItem) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(resource.transcript);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      utterance.onstart = () => setIsReading(true);
      utterance.onend = () => setIsReading(false);
      utterance.onerror = () => setIsReading(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="resources-view-container" className="learning-page min-h-screen bg-[#f8faff] px-4 pb-28 pt-5 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <header className="pr-32 sm:pr-36">
          <button id="resources-back-btn" type="button" onClick={onBack} className="mb-3 inline-flex items-center gap-1 rounded-xl px-1 py-1 text-xs font-bold text-slate-600 transition hover:bg-slate-100 hover:text-blue-700" aria-label="Back to Home"><ChevronLeft className="size-4" /> Back</button>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-600">English resources</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Learn English from the world around you.</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">Watch, read, listen, and speak with focused resources that turn everyday English into real confidence.</p>
        </header>

        <section className="mt-5 overflow-hidden rounded-3xl bg-gradient-to-br from-[#10234e] via-[#1e3f95] to-[#315ee7] p-5 text-white shadow-lg shadow-blue-900/15 sm:p-7">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-blue-50"><Sparkles className="size-3.5" /> Today’s five-minute boost</div>
              <h2 className="mt-4 text-xl font-black sm:text-2xl">Speak about one piece of English news today.</h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">Build vocabulary, understand the story, then use one opinion phrase in your own voice.</p>
            </div>
            <button id="open-daily-resource-btn" onClick={() => setSelectedResource(resources[1])} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-blue-700 shadow-sm transition hover:bg-blue-50"><Play className="size-4 fill-current" /> Open today’s resource</button>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-slate-900">Explore by skill</h2>
              <p className="text-xs text-slate-500">Choose a resource that matches how you want to practise.</p>
            </div>
            <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">Level {profile.level} · {profile.streakDays}-day streak</span>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {filters.map(filter => (
              <button key={filter} id={`resource-filter-${filter.toLowerCase()}`} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? 'shrink-0 rounded-full bg-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm' : 'shrink-0 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-600 transition hover:border-blue-200 hover:text-blue-700'}>{filter}</button>
            ))}
          </div>
        </section>

        <section className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredResources.map(resource => {
            const Icon = resourceIcons[resource.kind];
            const saved = savedIds.has(resource.id);
            return (
              <article key={resource.id} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_4px_18px_rgba(25,54,110,0.05)] transition hover:-translate-y-0.5 hover:shadow-lg">
                <button id={`open-resource-${resource.id}`} onClick={() => setSelectedResource(resource)} className={`relative flex h-36 w-full items-end overflow-hidden bg-gradient-to-br ${resource.color} p-4 text-left text-white`}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.36),transparent_40%)]" />
                  <span className="relative grid size-10 place-items-center rounded-2xl bg-white/20 backdrop-blur-sm"><Icon className="size-5" /></span>
                  <span className="relative ml-auto grid size-10 place-items-center rounded-full bg-white text-blue-700 shadow-sm"><Play className="ml-0.5 size-4 fill-current" /></span>
                </button>
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400"><span>{resource.kind}</span><span>{resource.minutes}</span></div>
                  <h3 className="mt-2 text-base font-black leading-tight text-slate-900">{resource.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{resource.summary}</p>
                  <div className="mt-4 flex items-center justify-between gap-2"><span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">{resource.level}</span><button onClick={() => toggleSaved(resource.id)} className={saved ? 'grid size-8 place-items-center rounded-xl bg-amber-50 text-amber-600' : 'grid size-8 place-items-center rounded-xl text-slate-400 hover:bg-slate-100'} aria-label={saved ? 'Remove saved resource' : 'Save resource'}>{saved ? <BookmarkCheck className="size-4 fill-amber-400" /> : <Bookmark className="size-4" />}</button></div>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      {selectedResource && (
        <div className="fixed inset-0 z-[60] flex items-end bg-slate-950/45 p-0 backdrop-blur-sm sm:items-center sm:justify-center sm:p-5" role="dialog" aria-modal="true" aria-label="Resource lesson">
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
            <div className={`relative h-48 bg-gradient-to-br ${selectedResource.color} p-5 text-white sm:h-56`}>
              <button onClick={() => { window.speechSynthesis?.cancel(); setIsReading(false); setSelectedResource(null); }} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-slate-950/20 text-white"><X className="size-5" /></button>
              <div className="flex h-full flex-col justify-end"><span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"><SelectedResourceIcon className="size-3" /> {selectedResource.kind} lesson · {selectedResource.minutes}</span><h2 className="max-w-md text-2xl font-black leading-tight">{selectedResource.title}</h2></div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm leading-relaxed text-slate-600">{selectedResource.summary}</p>
              <section className="mt-5 rounded-2xl bg-slate-50 p-4"><div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-blue-600">Listen and shadow</p><p className="mt-1 text-sm font-bold text-slate-900">Play the transcript, then repeat it aloud.</p></div><button id="resource-read-aloud-btn" onClick={() => readAloud(selectedResource)} className={isReading ? 'grid size-11 place-items-center rounded-2xl bg-blue-600 text-white animate-pulse' : 'grid size-11 place-items-center rounded-2xl bg-blue-600 text-white'} aria-label="Read lesson aloud"><Volume2 className="size-5" /></button></div><p className="mt-3 border-l-2 border-blue-400 pl-3 text-sm leading-relaxed text-slate-700">“{selectedResource.transcript}”</p></section>
              <section className="mt-4 rounded-2xl border border-amber-100 bg-amber-50 p-4"><p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-amber-700">Your speaking mission</p><p className="mt-1 text-sm font-bold leading-relaxed text-slate-900">{selectedResource.prompt}</p><button onClick={() => alert('Great choice. Open Practice when you are ready to say your answer aloud.')} className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-700">Practise this now <ChevronRight className="size-4" /></button></section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
