import React, { useState, useCallback, useEffect, useLayoutEffect } from 'react';
import { initialProfile, defaultFeedback, courseLessons, scenariosList } from './data/mockData';
import { ScreenId, ActiveTab, UserProfile, FeedbackData, LessonItem, ScenarioItem, PartnerMode } from './types';
import { BottomNav } from './components/BottomNav';
import type { VocabularyTab } from './types';
import { PersistentAccountControls } from './components/PersistentAccountControls';
import { HomeView } from './components/HomeView';
import { SpeakingPartnerView } from './components/SpeakingPartnerView';
import { CourseView } from './components/CourseView';
import { ScenarioView } from './components/ScenarioView';
import { FeedbackView } from './components/FeedbackView';
import { ProgressView } from './components/ProgressView';
import { ResourcesView } from './components/ResourcesView';
import { ProfileView } from './components/ProfileView';
import { VocabularyView } from './components/VocabularyView';
import { TalkToAIView } from './components/TalkToAIView';
import { QuestionAnswerView } from './components/QuestionAnswerView';
import { WelcomeDarkScreen, ValueCarouselScreen, GoalSettingScreen } from './components/OnboardingViews';
import { SplashWelcomeScreen } from './components/SplashWelcomeScreen';
import { OnboardingLearnScreen } from './components/OnboardingLearnScreen';
import { OnboardingGoalScreen } from './components/OnboardingGoalScreen';
import { AuthScreen } from './components/AuthScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup');
  const [partnerMode, setPartnerMode] = useState<PartnerMode>('AI Chat');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [vocabularyTab, setVocabularyTab] = useState<VocabularyTab>('vocabulary');
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [feedback, setFeedback] = useState<FeedbackData>(defaultFeedback);
  const [currentLesson, setCurrentLesson] = useState<LessonItem>(courseLessons[0]);
  const [appTheme, setAppTheme] = useState<'light' | 'dark' | 'system'>(() => {
    const savedTheme = localStorage.getItem('thespeakenglish-theme');
    return savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'system' ? savedTheme : 'system';
  });
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [currentScreen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => {
      const resolved = appTheme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : appTheme;
      setResolvedTheme(resolved);
      document.documentElement.dataset.theme = resolved;
    };

    applyTheme();
    mediaQuery.addEventListener('change', applyTheme);
    localStorage.setItem('thespeakenglish-theme', appTheme);
    return () => mediaQuery.removeEventListener('change', applyTheme);
  }, [appTheme]);

  // Tab change handler
  const handleTabChange = (tab: ActiveTab) => {
    if (tab === 'vocabulary') setVocabularyTab('vocabulary');
    setActiveTab(tab);
    switch (tab) {
      case 'home':
        setCurrentScreen('home');
        break;
      case 'learn':
        setCurrentScreen('course');
        break;
      case 'practice':
        setCurrentScreen('scenarios');
        break;
      case 'resources':
        setCurrentScreen('resources');
        break;
      case 'vocabulary':
        setCurrentScreen('vocabulary');
        break;
    }
  };

  // Screen navigation helper
  const navigateTo = useCallback((screen: ScreenId) => {
    if (screen === 'vocabulary') setVocabularyTab('vocabulary');
    setCurrentScreen(screen);
    // Sync bottom nav tab
    if (screen === 'home') setActiveTab('home');
    else if (screen === 'course') setActiveTab('learn');
    else if (screen === 'scenarios' || screen === 'partner') setActiveTab('practice');
    else if (screen === 'resources') setActiveTab('resources');
    else if (screen === 'progress') setActiveTab('home');
    else if (screen === 'vocabulary') setActiveTab('vocabulary');
    else if (screen === 'profile') setActiveTab('home');
  }, []);

  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const handleStartLesson = (lesson: LessonItem) => {
    setCurrentLesson(lesson);
    navigateTo('partner');
  };

  const handleSelectScenario = (scenario: ScenarioItem) => {
    navigateTo('partner');
  };

  const handleSurpriseMe = () => {
    const randomScenario = scenariosList[Math.floor(Math.random() * scenariosList.length)];
    navigateTo('partner');
  };

  const handleFinishFeedback = (newFeedback: FeedbackData) => {
    const safeOverall = Number.isFinite(newFeedback?.overallScore) ? newFeedback.overallScore : 8.5;
    const normalizedFeedback: FeedbackData = {
      ...defaultFeedback,
      ...newFeedback,
      overallScore: safeOverall,
      pronunciation: {
        score: Number.isFinite(newFeedback?.pronunciation?.score) ? newFeedback.pronunciation.score : defaultFeedback.pronunciation.score,
        comment: newFeedback?.pronunciation?.comment || defaultFeedback.pronunciation.comment
      },
      fluency: {
        score: Number.isFinite(newFeedback?.fluency?.score) ? newFeedback.fluency.score : defaultFeedback.fluency.score,
        comment: newFeedback?.fluency?.comment || defaultFeedback.fluency.comment
      },
      vocabulary: {
        score: Number.isFinite(newFeedback?.vocabulary?.score) ? newFeedback.vocabulary.score : defaultFeedback.vocabulary.score,
        comment: newFeedback?.vocabulary?.comment || defaultFeedback.vocabulary.comment
      },
      grammar: {
        score: Number.isFinite(newFeedback?.grammar?.score) ? newFeedback.grammar.score : defaultFeedback.grammar.score,
        comment: newFeedback?.grammar?.comment || defaultFeedback.grammar.comment
      },
    };
    setFeedback(normalizedFeedback);
    // Increment user progress
    setProfile(prev => {
      const prevAvg = Number.isFinite(prev.avgScore) ? prev.avgScore : 8.5;
      return {
        ...prev,
        lessonsCompleted: prev.lessonsCompleted + 1,
        streakDays: prev.streakDays < 7 ? 7 : prev.streakDays,
        avgScore: Number(((prevAvg * 4 + safeOverall) / 5).toFixed(1))
      };
    });
    navigateTo('feedback');
  };

  // Screens that should show the Bottom Navigation
  const showBottomNav = ['home', 'course', 'scenarios', 'progress', 'resources', 'profile', 'vocabulary'].includes(currentScreen);
  const showAccountControls = !['splash', 'auth', 'onboarding_learn', 'onboarding-learn', 'onboarding_goal', 'onboarding-goal', 'onboarding_welcome', 'onboarding-welcome', 'onboarding_carousel', 'onboarding-carousel', 'goals'].includes(currentScreen);

  return (
    <div className={`app-shell theme-${resolvedTheme}${showBottomNav ? ' has-navigation' : ''}${showAccountControls ? ' has-account-controls' : ''}`}>
      {showAccountControls && <PersistentAccountControls onOpenProfile={() => navigateTo('profile')} />}
      {showBottomNav && (
        <BottomNav activeTab={activeTab} onSelectTab={handleTabChange} />
      )}
      <div className="app-screen">
          {currentScreen === 'splash' && (
            <SplashWelcomeScreen
              onGetStarted={() => {
                setAuthMode('signup');
                navigateTo('auth');
              }}
              onSignIn={() => {
                setAuthMode('signin');
                navigateTo('auth');
              }}
              onDismiss={() => navigateTo('onboarding_learn')}
            />
          )}

          {currentScreen === 'auth' && (
            <AuthScreen
              initialMode={authMode}
              onBack={() => navigateTo('splash')}
              onSuccess={(userData) => {
                setProfile(prev => ({
                  ...prev,
                  name: userData.name,
                  email: userData.email
                }));
                if (userData.isNewUser) {
                  navigateTo('onboarding_learn');
                } else {
                  navigateTo('home');
                }
              }}
            />
          )}

          {(currentScreen === 'onboarding_learn' || currentScreen === 'onboarding-learn') && (
            <OnboardingLearnScreen
              onNext={() => navigateTo('onboarding_goal')}
              onSkip={() => navigateTo('home')}
            />
          )}

          {(currentScreen === 'onboarding_goal' || currentScreen === 'onboarding-goal') && (
            <OnboardingGoalScreen
              onBack={() => navigateTo('onboarding_learn')}
              onSkip={() => navigateTo('home')}
              onContinue={(selectedGoal) => {
                handleUpdateProfile({ selectedGoal, goal: selectedGoal });
                navigateTo('home');
              }}
            />
          )}

          {currentScreen === 'home' && (
            <HomeView
              profile={profile}
              onNavigate={navigateTo}
              onOpenScenario={(scenarioId) => navigateTo('scenarios')}
              onSelectPartnerMode={(mode) => setPartnerMode(mode)}
            />
          )}

          {currentScreen === 'partner' && (
            <SpeakingPartnerView
              initialMode={partnerMode}
              onBack={() => navigateTo('home')}
              onFinishFeedback={handleFinishFeedback}
            />
          )}

          {currentScreen === 'course' && (
            <CourseView
              onBack={() => navigateTo('home')}
              onStartLesson={handleStartLesson}
            />
          )}

          {currentScreen === 'scenarios' && (
            <ScenarioView
              onBack={() => navigateTo('home')}
              onSelectScenario={handleSelectScenario}
              onSurpriseMe={handleSurpriseMe}
            />
          )}

          {currentScreen === 'vocabulary' && (
            <VocabularyView
              activeTab={vocabularyTab}
              onSelectTab={setVocabularyTab}
              onBack={() => navigateTo('home')}
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
            />
          )}

          {currentScreen === 'talk_to_ai' && (
            <TalkToAIView
              onBack={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'question_answer' && (
            <QuestionAnswerView
              onBack={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'feedback' && (
            <FeedbackView
              feedback={feedback}
              onBack={() => navigateTo('partner')}
              onContinue={() => navigateTo('home')}
            />
          )}

          {currentScreen === 'progress' && (
            <ProgressView
              profile={profile}
              onBack={() => navigateTo('home')}
              onKeepGoing={() => navigateTo('partner')}
            />
          )}

          {currentScreen === 'resources' && <ResourcesView profile={profile} onBack={() => navigateTo('home')} />}

          {currentScreen === 'profile' && (
            <ProfileView
              profile={profile}
              onNavigate={navigateTo}
              onUpdateProfile={handleUpdateProfile}
              currentMode={appTheme}
              onChangeMode={(m) => setAppTheme(m)}
            />
          )}

          {currentScreen === 'onboarding_welcome' && (
            <WelcomeDarkScreen
              onComplete={() => navigateTo('home')}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'onboarding_carousel' && (
            <ValueCarouselScreen
              onComplete={() => navigateTo('goals')}
              onNavigate={navigateTo}
            />
          )}

          {currentScreen === 'goals' && (
            <GoalSettingScreen
              onComplete={(goal) => {
                if (goal) handleUpdateProfile({ goal });
              }}
              onNavigate={navigateTo}
            />
          )}
      </div>
    </div>
  );
}
