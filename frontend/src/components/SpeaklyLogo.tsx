import React from 'react';

interface VoiceMarkProps {
  size?: number;
  className?: string;
}

export const VoiceMark: React.FC<VoiceMarkProps> = ({ size = 36, className = '' }) => (
  <svg
    viewBox="40 0 420 590"
    width={size}
    height={size}
    className={className}
    style={{ color: 'var(--voice-mark-color, #111111)' }}
    role="img"
    aria-label="TheSpeakEnglish speaking face"
  >
    {/* A tapered, open face profile, matching the supplied brand reference. */}
    <path
      fill="currentColor"
      d="M165 13C197 22 223 58 232 96C241 129 220 146 223 170C226 192 249 212 269 236C284 254 288 270 269 283C260 289 246 292 247 298C248 306 261 314 259 326C257 339 232 344 220 350C225 354 243 359 249 370C254 382 244 388 237 395C228 404 238 419 236 435C234 457 222 469 196 469C173 469 151 461 129 466C91 475 66 521 55 576C48 538 59 504 77 479C95 454 116 443 141 443C162 443 187 451 204 445C218 441 220 429 217 413C213 397 217 389 228 379C232 376 232 375 227 372C215 365 195 358 194 349C193 340 217 335 234 327C244 323 242 321 236 312C224 294 228 283 246 275C257 270 264 267 263 259C262 250 243 231 228 215C202 187 197 167 208 137C214 120 217 111 211 91C203 62 188 35 165 13Z"
    />
    <g fill="none" strokeLinecap="round">
      <path d="M275 339C296 357 296 386 275 405" stroke="#21b7f4" strokeWidth="16" />
      <path d="M301 307C340 344 340 398 301 437" stroke="#008cff" strokeWidth="22" />
      <path d="M336 274C393 329 393 415 336 469" stroke="#0065ff" strokeWidth="26" />
      <path d="M380 241C452 312 452 430 381 504" stroke="#0635df" strokeWidth="29" />
    </g>
  </svg>
);

export const BrandWordmark: React.FC<{ isDark?: boolean; className?: string }> = ({ isDark = false, className = '' }) => (
  <span className={`inline-flex items-baseline whitespace-nowrap font-extrabold tracking-[-0.045em] normal-case ${className}`}>
    <span className={isDark ? 'text-white' : 'text-slate-950'}>The</span>
    <span className="bg-gradient-to-r from-[#38bdf8] via-[#2563eb] to-[#173ec9] bg-clip-text text-transparent">SpeakEnglish</span>
  </span>
);

export const SpeaklyLogo: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  isDark?: boolean;
  className?: string;
  onClick?: () => void;
}> = ({ size = 'md', isDark = false, className = '', onClick }) => {
  const iconSize = size === 'sm' ? 32 : size === 'lg' ? 56 : 42;
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-[19px] sm:text-xl';
  const rootClass = ['inline-flex items-center gap-2 select-none', onClick ? 'cursor-pointer' : '', className].filter(Boolean).join(' ');

  return (
    <div className={rootClass} onClick={onClick} style={isDark ? { '--voice-mark-color': '#ffffff', '--voice-wave-color': '#afc1ff' } as React.CSSProperties : undefined}>
      <VoiceMark size={iconSize} className="shrink-0" />
      <div className="flex flex-col leading-none" style={{ transform: 'translateY(3px)' }}>
        <BrandWordmark isDark={isDark} className={textSize} />
      </div>
    </div>
  );
};
