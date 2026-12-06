export type ActiveTab = 'home' | 'learn' | 'practice' | 'resources' | 'vocabulary';
export type VocabularyTab = 'words' | 'topics' | 'journey' | 'practice' | 'vocabulary' | 'my-space' | 'premium';

export type PartnerMode = 'AI Chat' | 'Role Play' | 'Vocabulary' | 'Pronunciation' | 'Talk to AI' | 'Question & Answer';

export type ScreenId = 
  | 'splash'
  | 'auth'
  | 'onboarding_learn'
  | 'onboarding-learn'
  | 'onboarding_goal'
  | 'onboarding-goal'
  | 'home'
  | 'course'
  | 'partner'
  | 'scenarios'
  | 'vocabulary'
  | 'talk_to_ai'
  | 'question_answer'
  | 'feedback'
  | 'progress'
  | 'resources'
  | 'profile'
  | 'goals'
  | 'onboarding_carousel'
  | 'onboarding_welcome'
  | 'onboarding-welcome'
  | 'onboarding-carousel'
  | 'onboarding-goal';

export interface VocabularyWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
  category: 'Workplace' | 'Interview' | 'Daily Life' | 'Travel' | 'Healthcare' | 'Customer Service' | 'Business' | 'Academic' | 'Hospitality' | 'Food & Nutrition';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  roles?: LearnerRole[];
  visualPosition?: string;
}

export type LearnerRole =
  | 'Student'
  | 'Working Professional'
  | 'Teacher'
  | 'Developer'
  | 'Salesperson'
  | 'Job Seeker'
  | 'Healthcare Professional'
  | 'Customer Support Specialist'
  | 'Entrepreneur'
  | 'Hospitality Professional'
  | 'Researcher'
  | 'Everyday English';

export interface RoleLearningPlan {
  role: LearnerRole;
  label: string;
  description: string;
  dailyMission: string;
  vocabularyIds: string[];
  scenarioLabel: string;
  skills: string[];
  weeklyOutcome: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  bio: string;
  level: string;
  streakDays: number;
  lessonsCompleted: number;
  avgScore: number;
  dailyGoalMins?: number;
  weeklyGoal: number;
  goalProgress: number; // e.g. 70 for 70%
  selectedGoal: string;
  goal?: string;
  isPremium: boolean;
}

export interface SkillScore {
  score: number;
  comment: string;
}

export interface FeedbackData {
  overallScore: number;
  pronunciation: SkillScore;
  fluency: SkillScore;
  vocabulary: SkillScore;
  grammar: SkillScore;
  headline: string;
  subtitle: string;
  aiFeedback: string;
  tips: string[];
}

export interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  timestamp: string;
  correction?: string;
}

export interface ScenarioItem {
  id: string;
  title: string;
  category: 'Work' | 'Education' | 'Daily Life' | 'Travel';
  description: string;
  popular?: boolean;
  iconName: string;
  bgGrad: string;
  iconColor: string;
  starterPrompt: string;
}

export interface LessonItem {
  id: number;
  title: string;
  duration: string;
  type: string;
  locked: boolean;
  completed?: boolean;
  description?: string;
}
