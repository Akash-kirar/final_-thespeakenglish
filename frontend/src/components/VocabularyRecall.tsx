import { useState } from 'react';
import { Volume2, RotateCcw, Check } from 'lucide-react';
import type { VocabularyWord } from '../types';

export function VocabularyRecall({ words, onRemember, onListen, onFilters }: {
  words: VocabularyWord[];
  onRemember: (id: string) => void;
  onListen: (word: VocabularyWord) => void;
  onFilters: () => void;
}) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [remembered, setRemembered] = useState(0);
  const [retryIds, setRetryIds] = useState<string[]>([]);
  const [retrying, setRetrying] = useState(false);
  const deck = retrying ? words.filter(word => retryIds.includes(word.id)) : words;
  const word = deck[index];

  function answer(known: boolean) {
    if (!word) return;
    if (known) { onRemember(word.id); setRemembered(value => value + 1); }
    else if (!retrying) setRetryIds(previous => [...previous, word.id]);
    setRevealed(false);
    setIndex(value => value + 1);
  }

  return <section id="vocab-recall-panel" className="mx-auto w-full max-w-2xl p-4">
    <div className="rounded-3xl border border-blue-100 bg-white p-5 sm:p-8">
      {!words.length ? <><h3 className="text-xl font-bold text-slate-900">No words match your choices</h3><button className="mt-4 rounded-xl bg-blue-600 px-4 py-3 text-white" onClick={onFilters}>Choose topics and levels</button></> : !word ? <>
        <h3 className="text-xl font-bold text-slate-900">Practice round complete</h3>
        <p className="mt-3 text-slate-600">{remembered} successful recalls. Your review schedule has been updated.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {!retrying && retryIds.length > 0 && <button className="rounded-xl bg-blue-600 px-4 py-3 text-white" onClick={() => { setRetrying(true); setIndex(0); }}>Retry {retryIds.length} words</button>}
          <button className="rounded-xl border border-slate-300 px-4 py-3 text-slate-700" onClick={() => { setRetrying(false); setRetryIds([]); setIndex(0); setRemembered(0); }}>Start another round</button>
        </div>
      </> : <>
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{retrying ? 'Retry round' : 'Recall practice'} · {index + 1} of {deck.length}</p>
        <h3 className="mt-5 break-words text-3xl font-black text-slate-900">{word.word}</h3>
        <button className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700" onClick={() => onListen(word)}><Volume2 size={18} /> Listen</button>
        <p className="mt-5 text-sm text-slate-600">Say the meaning and make your own sentence before revealing the answer.</p>
        {!revealed ? <button className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-bold text-white" onClick={() => setRevealed(true)}>Reveal meaning</button> : <div className="mt-5" aria-live="polite">
          <p className="text-slate-900">{word.meaning}</p><p className="mt-3 text-sm italic text-slate-600">{word.example}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 p-3 text-slate-700" onClick={() => answer(false)}><RotateCcw size={16} /> Need more practice</button>
            <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 p-3 font-bold text-white" onClick={() => answer(true)}><Check size={16} /> I remembered</button>
          </div>
        </div>}
      </>}
    </div>
  </section>;
}
