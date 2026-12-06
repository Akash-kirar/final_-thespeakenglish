import { useState, type ReactNode } from 'react';
import {
  ArrowLeft, ArrowRight, BriefcaseBusiness, Check, ChevronRight, Code2, Globe2,
  GraduationCap, Headphones, Hotel, MessagesSquare, Presentation, Rocket, Stethoscope, type LucideIcon,
} from 'lucide-react';
import { teacherPhoto } from '../assets/people';
import { roleLearningPlans } from '../data/mockData';
import { LearnerRole } from '../types';
import { IntroHeader } from './SplashWelcomeScreen';

export interface GoalOption {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

interface GoalSelectionProps {
  id: string;
  title: ReactNode;
  description: string;
  options: GoalOption[];
  onBack: () => void;
  onContinue: (goal: string) => void;
  onSkip?: () => void;
  actionId: string;
}

export function GoalSelection({ id, title, description, options, onBack, onContinue, onSkip, actionId }: GoalSelectionProps) {
  const [selectedTitle, setSelectedTitle] = useState(options[0].title);

  return (
    <section id={id} className="intro-screen intro-screen-light intro-goals">
      <IntroHeader>
        {onSkip && <button id="goal-skip-btn" className="intro-link" onClick={onSkip}>Skip <ChevronRight size={16} aria-hidden="true" /></button>}
      </IntroHeader>
      <div className="intro-goal-layout">
        <div className="intro-goal-copy">
          <button id="goal-back-btn" className="intro-back" onClick={onBack}><ArrowLeft size={16} aria-hidden="true" /> Back</button>
          <h1 id="goal-heading" className="intro-title intro-title-medium">{title}</h1>
          <p className="intro-description">{description}</p>
          <div className="intro-goal-photo"><img src={teacherPhoto} alt="" /></div>
        </div>
        <div className="intro-goal-form">
          <fieldset aria-labelledby="goal-heading" className="intro-options">
            {options.map(({ id: optionId, title: optionTitle, subtitle, icon: Icon }) => (
              <label key={optionId} id={`goal-option-${optionId}`} className="intro-option">
                <input className="sr-only" type="radio" name={`${id}-goal`} value={optionTitle} checked={selectedTitle === optionTitle} onChange={() => setSelectedTitle(optionTitle)} />
                <span className="intro-option-icon"><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
                <span className="intro-option-text"><strong>{optionTitle}</strong><span>{subtitle}</span></span>
                <span className="intro-option-check" aria-hidden="true">{selectedTitle === optionTitle && <Check size={13} strokeWidth={3} />}</span>
              </label>
            ))}
          </fieldset>
          <button id={actionId} className="intro-button" onClick={() => onContinue(selectedTitle)}>Continue <ArrowRight size={19} aria-hidden="true" /></button>
        </div>
      </div>
    </section>
  );
}

const roleIcons: Record<LearnerRole, LucideIcon> = {
  Student: GraduationCap,
  'Working Professional': BriefcaseBusiness,
  Teacher: Presentation,
  Developer: Code2,
  Salesperson: MessagesSquare,
  'Job Seeker': BriefcaseBusiness,
  'Healthcare Professional': Stethoscope,
  'Customer Support Specialist': Headphones,
  Entrepreneur: Rocket,
  'Hospitality Professional': Hotel,
  Researcher: Presentation,
  'Everyday English': Globe2,
};

const goals: GoalOption[] = roleLearningPlans.map(plan => ({
  id: plan.role.toLowerCase().replace(/\s+/g, '-'),
  title: plan.role,
  subtitle: plan.description,
  icon: roleIcons[plan.role],
}));

interface OnboardingGoalScreenProps {
  onBack: () => void;
  onContinue: (selectedGoal: string) => void;
  onSkip: () => void;
}

export function OnboardingGoalScreen(props: OnboardingGoalScreenProps) {
  return (
    <GoalSelection
      id="onboarding-goal-screen"
      actionId="goal-continue-btn"
      title={<>What’s your <em>goal?</em></>}
      description="Choose the role that fits you so we can personalize your speaking practice."
      options={goals}
      {...props}
    />
  );
}
