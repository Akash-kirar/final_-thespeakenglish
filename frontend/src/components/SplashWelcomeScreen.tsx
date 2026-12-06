import type { ReactNode } from 'react';
import { ArrowRight, BookOpen, ChevronRight, Globe2, MessageCircle, Sparkles, Users } from 'lucide-react';
import { conversationPhoto } from '../assets/people';
import { SpeaklyLogo } from './SpeaklyLogo';
import './onboarding.css';

interface SplashWelcomeScreenProps {
  onDismiss: () => void;
  onGetStarted?: () => void;
  onSignIn?: () => void;
}

export function IntroHeader({ children, isDark = false }: { children?: ReactNode; isDark?: boolean }) {
  return (
    <header className="intro-header">
      <SpeaklyLogo size="md" isDark={isDark} />
      {children}
    </header>
  );
}

export function IntroFeatures({ onSelect, learning = false }: { onSelect: () => void; learning?: boolean }) {
  const items = [
    { label: 'Real conversations', icon: MessageCircle },
    { label: 'Personalized learning', icon: BookOpen },
    { label: 'Build confidence', icon: Sparkles },
    learning ? { label: 'Global opportunities', icon: Globe2 } : { label: 'AI speaking partner', icon: Users },
  ];
  return (
    <div className="intro-features">
      {items.map(({ label, icon: Icon }) => (
        <button key={label} onClick={onSelect}>
          <Icon size={19} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

export function SplashWelcomeScreen({ onDismiss, onGetStarted, onSignIn }: SplashWelcomeScreenProps) {
  return (
    <section id="splash-welcome-screen" className="intro-screen intro-screen-dark">
      <IntroHeader isDark>
        <button id="splash-skip-btn" className="intro-link" onClick={onDismiss}>
          Skip <ChevronRight size={16} aria-hidden="true" />
        </button>
      </IntroHeader>
      <div className="intro-hero">
        <div className="intro-copy">
          <h1 className="intro-title">English for <em>your life.</em></h1>
          <p className="intro-description">Practice real conversations with your AI speaking partner and get feedback as you go.</p>
          <div className="intro-actions">
            <button id="splash-get-started-btn" className="intro-button" onClick={onGetStarted ?? onDismiss}>
              Get Started <ArrowRight size={19} aria-hidden="true" />
            </button>
            <button id="splash-sign-in-btn" className="intro-button intro-button-secondary" onClick={onSignIn ?? onDismiss}>Sign In</button>
          </div>
        </div>
        <div className="intro-photo">
          <img src={conversationPhoto} alt="English learners in conversation" fetchPriority="high" />
        </div>
      </div>
      <IntroFeatures onSelect={onDismiss} />
    </section>
  );
}
