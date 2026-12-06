import { useState } from 'react';
import { ArrowRight, Briefcase, ChevronRight, Coffee, Dumbbell, GraduationCap, Plane } from 'lucide-react';
import { conversationPhoto, learnerPhoto, teacherPhoto } from '../assets/people';
import type { ScreenId } from '../types';
import { IntroHeader } from './SplashWelcomeScreen';
import { GoalSelection } from './OnboardingGoalScreen';

interface OnboardingProps {
  onComplete: (goal?: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function WelcomeDarkScreen({ onNavigate }: OnboardingProps) {
  return (
    <section id="welcome-dark-container" className="intro-screen intro-screen-dark">
      <IntroHeader isDark>
        <button className="intro-link" onClick={() => onNavigate('home')}>Skip to App <ChevronRight size={16} aria-hidden="true" /></button>
      </IntroHeader>
      <div className="intro-hero">
        <div className="intro-copy">
          <h1 className="intro-title intro-title-medium">Speak with <em>Elena.</em></h1>
          <p className="intro-description">Talk through real situations with your AI English tutor and get feedback on your speaking.</p>
          <div className="intro-actions">
            <button id="dark-get-started-btn" className="intro-button" onClick={() => onNavigate('onboarding_carousel')}>
              Get Started <ArrowRight size={19} aria-hidden="true" />
            </button>
            <button className="intro-button intro-button-secondary" onClick={() => onNavigate('home')}>Log in</button>
          </div>
        </div>
        <div className="intro-photo intro-photo-portrait"><img src={teacherPhoto} alt="Elena, your AI speaking partner" /></div>
      </div>
    </section>
  );
}

const slides = [
  { title: 'Speak English confidently', subtitle: 'Practice anytime with your AI speaking partner in a relaxed, judgment-free conversation.', image: conversationPhoto, alt: 'English learners talking together' },
  { title: 'Get ready for work and interviews', subtitle: 'Rehearse meetings, presentations, client calls and job interviews in English.', image: learnerPhoto, alt: 'An English learner' },
  { title: 'Get instant audio feedback', subtitle: 'Review your pronunciation, fluency, vocabulary and grammar with personalized practice tips.', image: teacherPhoto, alt: 'Elena, your speaking partner' },
];

export function ValueCarouselScreen({ onNavigate }: OnboardingProps) {
  const [slide, setSlide] = useState(0);
  const current = slides[slide];
  const isLast = slide === slides.length - 1;

  return (
    <section id="value-carousel-container" className="intro-screen intro-screen-light">
      <IntroHeader>
        <button className="intro-link" onClick={() => onNavigate('home')}>Skip <ChevronRight size={16} aria-hidden="true" /></button>
      </IntroHeader>
      <div className="intro-hero">
        <div className="intro-copy">
          <h1 className="intro-title intro-title-medium" aria-live="polite">{current.title}</h1>
          <p className="intro-description">{current.subtitle}</p>
          <div className="intro-slide-nav" aria-label="Introduction slides">
            {slides.map(({ title }, index) => (
              <button key={title} aria-label={title} aria-current={index === slide ? 'step' : undefined} onClick={() => setSlide(index)} />
            ))}
          </div>
          <div className="intro-actions">
            <button id="carousel-continue-btn" className="intro-button" onClick={() => isLast ? onNavigate('goals') : setSlide(slide + 1)}>
              {isLast ? 'Set Your Goal' : 'Continue'} <ArrowRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className={`intro-photo${slide ? ' intro-photo-portrait' : ''}`}><img src={current.image} alt={current.alt} /></div>
      </div>
    </section>
  );
}

const personalGoals = [
  { id: 'career', title: 'Career & Job Interviews', subtitle: 'Meetings, interviews and presentations', icon: Briefcase },
  { id: 'daily', title: 'Daily Conversation', subtitle: 'Casual conversations and new friendships', icon: Coffee },
  { id: 'travel', title: 'Travel & Exploring', subtitle: 'Airports, hotels and exploring new places', icon: Plane },
  { id: 'academic', title: 'Exams & Academics', subtitle: 'IELTS, TOEFL and university talks', icon: GraduationCap },
  { id: 'confidence', title: 'Building Confidence', subtitle: 'Feel more comfortable speaking English', icon: Dumbbell },
];

export function GoalSettingScreen({ onComplete, onNavigate }: OnboardingProps) {
  return (
    <GoalSelection
      id="goal-setting-container"
      actionId="confirm-goal-btn"
      title={<>What is your <em>main goal?</em></>}
      description="We’ll personalize your speaking practice based on your goal."
      options={personalGoals}
      onBack={() => onNavigate('home')}
      onContinue={goal => { onComplete(goal); onNavigate('home'); }}
    />
  );
}
