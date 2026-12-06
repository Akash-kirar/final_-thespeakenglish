import { ArrowRight, ChevronRight } from 'lucide-react';
import { learnerPhoto } from '../assets/people';
import { IntroFeatures, IntroHeader } from './SplashWelcomeScreen';

interface OnboardingLearnScreenProps {
  onNext: () => void;
  onSkip: () => void;
}

export function OnboardingLearnScreen({ onNext, onSkip }: OnboardingLearnScreenProps) {
  return (
    <section id="onboarding-learn-screen" className="intro-screen intro-screen-light">
      <IntroHeader>
        <button id="learn-skip-btn" className="intro-link" onClick={onSkip}>
          Skip <ChevronRight size={16} aria-hidden="true" />
        </button>
      </IntroHeader>
      <div className="intro-hero">
        <div className="intro-copy">
          <h1 className="intro-title intro-title-medium">Learn the English <em>you need.</em></h1>
          <p className="intro-description">Choose a goal and practice the conversations that matter to you at school, at work and on the go.</p>
          <div className="intro-actions">
            <button id="learn-next-btn" className="intro-button" onClick={onNext}>Next <ArrowRight size={19} aria-hidden="true" /></button>
          </div>
        </div>
        <div className="intro-photo intro-photo-portrait">
          <img src={learnerPhoto} alt="A learner ready for speaking practice" />
        </div>
      </div>
      <IntroFeatures learning onSelect={onNext} />
    </section>
  );
}
