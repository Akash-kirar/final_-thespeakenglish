import { UserProfile, FeedbackData, ScenarioItem, LessonItem, VocabularyWord, RoleLearningPlan } from '../types';
import { learnerPhoto } from '../assets/people';

export const initialProfile: UserProfile = {
  name: "Akash Kirar",
  email: "akashkirar541@gmail.com",
  avatarUrl: learnerPhoto,
  bio: "Learning English for a better future.",
  level: "B1",
  streakDays: 7,
  lessonsCompleted: 25,
  avgScore: 8.5,
  dailyGoalMins: 15,
  weeklyGoal: 5,
  goalProgress: 70,
  selectedGoal: "Student",
  isPremium: false,
};

export const defaultFeedback: FeedbackData = {
  overallScore: 8.5,
  pronunciation: {
    score: 8.0,
    comment: "Clear and natural pronunciation"
  },
  fluency: {
    score: 8.5,
    comment: "Smooth and continuous speaking"
  },
  vocabulary: {
    score: 8.0,
    comment: "Good range of words"
  },
  grammar: {
    score: 7.5,
    comment: "Mostly accurate sentence structure"
  },
  headline: "Great Job! 🎉",
  subtitle: "You spoke clearly and confidently.",
  aiFeedback: "You used good vocabulary and spoke naturally. Try to slow down a little in some sentences to improve clarity and grammar.",
  tips: [
    "Pause deliberately before introducing key numerical figures or conclusions.",
    "Use professional transition phrases like 'Moving to our next point...' or 'From my perspective...'",
    "Maintain steady pitch modulation when summarizing complex challenges."
  ]
};

export const scenariosList: ScenarioItem[] = [
  {
    id: "job-interview",
    title: "Job Interview",
    category: "Work",
    description: "Practice common interview questions and make a great impression.",
    popular: true,
    iconName: "Briefcase",
    bgGrad: "from-rose-50 to-pink-100",
    iconColor: "text-rose-500",
    starterPrompt: "Welcome to the interview! Can you tell me a little bit about yourself and why you're interested in this role?"
  },
  {
    id: "team-meeting",
    title: "Team Meeting",
    category: "Work",
    description: "Discuss ideas, share opinions, and collaborate effectively.",
    popular: false,
    iconName: "Users",
    bgGrad: "from-amber-50 to-orange-100",
    iconColor: "text-amber-500",
    starterPrompt: "Hey team! Let's kick off today's sync. Akash, would you like to give a quick update on your sprint goals?"
  },
  {
    id: "client-call",
    title: "Client Call",
    category: "Work",
    description: "Handle customer conversations with confidence.",
    popular: false,
    iconName: "PhoneCall",
    bgGrad: "from-sky-50 to-blue-100",
    iconColor: "text-sky-500",
    starterPrompt: "Good afternoon! Thank you for scheduling this call with us. How can we assist with your latest project requirement?"
  },
  {
    id: "college-presentation",
    title: "College Presentation",
    category: "Education",
    description: "Speak clearly and confidently in front of an audience.",
    popular: false,
    iconName: "Presentation",
    bgGrad: "from-purple-50 to-indigo-100",
    iconColor: "text-purple-500",
    starterPrompt: "You are standing on stage ready to deliver your presentation slides. How would you open your speech to capture everyone's attention?"
  },
  {
    id: "travel-airport",
    title: "Travel & Airport",
    category: "Travel",
    description: "Navigate travel situations and communicate easily.",
    popular: false,
    iconName: "Plane",
    bgGrad: "from-emerald-50 to-teal-100",
    iconColor: "text-emerald-500",
    starterPrompt: "Good day, sir. May I have your passport and boarding pass, please? Are you traveling for business or leisure?"
  },
  {
    id: "making-friends",
    title: "Making New Friends",
    category: "Daily Life",
    description: "Have natural and engaging conversations.",
    popular: false,
    iconName: "HeartHandshake",
    bgGrad: "from-rose-50 to-red-100",
    iconColor: "text-pink-500",
    starterPrompt: "Hi there! I noticed you were reading that book on design. Is it as good as people say?"
  }
];

export const courseLessons: LessonItem[] = [
  {
    id: 1,
    title: "Introducing Yourself",
    duration: "5 min",
    type: "Video + Practice",
    locked: false,
    completed: true,
    description: "Master the 30-second professional pitch to introduce yourself smoothly in meetings and networking."
  },
  {
    id: 2,
    title: "Talking About Your Work",
    duration: "7 min",
    type: "Conversation Practice",
    locked: true,
    completed: false,
    description: "Explain your daily tasks, achievements, and responsibilities with clarity and precision."
  },
  {
    id: 3,
    title: "Joining a Meeting",
    duration: "6 min",
    type: "Role Play",
    locked: true,
    completed: false,
    description: "Learn how to ask questions, interrupt politely, and agree or disagree diplomatically."
  },
  {
    id: 4,
    title: "Giving Opinions",
    duration: "8 min",
    type: "Real-life Scenarios",
    locked: true,
    completed: false,
    description: "Structure persuasive arguments using evidence, nuance, and professional tone."
  }
];

export const weeklyProgressData = [
  { day: "Mon", score: 2.1, date: "Sep 7" },
  { day: "Tue", score: 3.4, date: "Sep 8" },
  { day: "Wed", score: 4.8, date: "Sep 9" },
  { day: "Thu", score: 5.2, date: "Sep 10" },
  { day: "Fri", score: 6.5, date: "Sep 11" },
  { day: "Sat", score: 7.3, date: "Sep 12" },
  { day: "Sun", score: 8.5, date: "Sep 13" },
];

export const goalsList = [
  {
    id: "student",
    title: "Student",
    subtitle: "Presentations, interviews, college conversations",
    iconName: "GraduationCap",
    color: "bg-blue-100 text-blue-600"
  },
  {
    id: "working-professional",
    title: "Working Professional",
    subtitle: "Meetings, emails, workplace speaking",
    iconName: "Briefcase",
    color: "bg-amber-100 text-amber-600"
  },
  {
    id: "teacher",
    title: "Teacher",
    subtitle: "Classroom English",
    iconName: "BookOpen",
    color: "bg-emerald-100 text-emerald-600"
  },
  {
    id: "developer",
    title: "Developer",
    subtitle: "Technical interviews + workplace communication",
    iconName: "Code",
    color: "bg-indigo-100 text-indigo-600"
  },
  {
    id: "salesperson",
    title: "Salesperson",
    subtitle: "Customer conversations",
    iconName: "UserCheck",
    color: "bg-purple-100 text-purple-600"
  },
  {
    id: "other",
    title: "Other",
    subtitle: "Personal growth",
    iconName: "Globe",
    color: "bg-teal-100 text-teal-600"
  }
];

export const vocabularyList: VocabularyWord[] = [
  {
    id: "vocab-1",
    word: "Articulate",
    phonetic: "/ɑːˈtɪk.jə.lət/",
    partOfSpeech: "adjective / verb",
    meaning: "Able to express thoughts, ideas, and feelings clearly and effectively in speech or writing.",
    example: "She gave an articulate presentation that convinced all executive stakeholders immediately.",
    category: "Interview",
    level: "Intermediate",
    roles: ['Student', 'Teacher', 'Working Professional', 'Developer'],
    visualPosition: 'left center'
  },
  {
    id: "vocab-2",
    word: "Collaborate",
    phonetic: "/kəˈlæb.ə.reɪt/",
    partOfSpeech: "verb",
    meaning: "To work together with someone or a group to produce or achieve something.",
    example: "Our engineering and marketing teams collaborate closely on every product release.",
    category: "Workplace",
    level: "Beginner",
    roles: ['Working Professional', 'Developer', 'Teacher', 'Salesperson'],
    visualPosition: 'center center'
  },
  {
    id: "vocab-3",
    word: "Streamline",
    phonetic: "/ˈstriːm.laɪn/",
    partOfSpeech: "verb",
    meaning: "To make an organization, process, or system simpler, smoother, and more efficient.",
    example: "We introduced automated workflows to streamline our weekly reporting cycle.",
    category: "Workplace",
    level: "Intermediate",
    roles: ['Working Professional', 'Developer', 'Teacher'],
    visualPosition: 'center center'
  },
  {
    id: "vocab-4",
    word: "Proactive",
    phonetic: "/prəʊˈæk.tɪv/",
    partOfSpeech: "adjective",
    meaning: "Taking action to control a situation rather than just reacting to it after it happens.",
    example: "Employers always value proactive candidates who anticipate problems before they arise.",
    category: "Interview",
    level: "Intermediate",
    roles: ['Student', 'Working Professional', 'Salesperson'],
    visualPosition: 'left center'
  },
  {
    id: "vocab-5",
    word: "Resilient",
    phonetic: "/rɪˈzɪl.jənt/",
    partOfSpeech: "adjective",
    meaning: "Able to withstand, recover quickly from, and adapt to difficult situations or setbacks.",
    example: "The team remained remarkably resilient despite unexpected delays in the launch schedule.",
    category: "Interview",
    level: "Advanced",
    roles: ['Student', 'Working Professional', 'Teacher'],
    visualPosition: 'left center'
  },
  {
    id: "vocab-6",
    word: "Comprehensive",
    phonetic: "/ˌkɒm.prɪˈhen.sɪv/",
    partOfSpeech: "adjective",
    meaning: "Including or dealing with all or nearly all elements or aspects of something; complete.",
    example: "The manager conducted a comprehensive review of all quarterly performance milestones.",
    category: "Workplace",
    level: "Intermediate",
    roles: ['Working Professional', 'Teacher', 'Developer'],
    visualPosition: 'center center'
  },
  {
    id: "vocab-7",
    word: "Accommodate",
    phonetic: "/əˈkɒm.ə.deɪt/",
    partOfSpeech: "verb",
    meaning: "To provide lodging, space, or make adjustments to fit someone's needs or wishes.",
    example: "The hotel staff was happy to accommodate our request for an early check-in.",
    category: "Travel",
    level: "Intermediate",
    roles: ['Everyday English', 'Salesperson'],
    visualPosition: 'right center'
  },
  {
    id: "vocab-8",
    word: "Punctual",
    phonetic: "/ˈpʌŋk.tʃu.əl/",
    partOfSpeech: "adjective",
    meaning: "Arriving or doing something at the exact agreed time; not late.",
    example: "Being punctual to morning meetings demonstrates your reliability and professionalism.",
    category: "Workplace",
    level: "Beginner",
    roles: ['Student', 'Working Professional', 'Teacher', 'Salesperson'],
    visualPosition: 'left center'
  },
  {
    id: "vocab-9",
    word: "Spontaneous",
    phonetic: "/spɒnˈteɪ.ni.əs/",
    partOfSpeech: "adjective",
    meaning: "Happening naturally without being planned, forced, or organized in advance.",
    example: "We had a spontaneous dinner conversation that turned into a wonderful friendship.",
    category: "Daily Life",
    level: "Intermediate",
    roles: ['Everyday English', 'Student'],
    visualPosition: 'center center'
  },
  {
    id: "vocab-10",
    word: "Itinerary",
    phonetic: "/aɪˈtɪn.ər.ər.i/",
    partOfSpeech: "noun",
    meaning: "A planned route or journey schedule listing places to visit and times.",
    example: "Please verify our flight and hotel itinerary before we head to the airport tomorrow.",
    category: "Travel",
    level: "Beginner",
    roles: ['Everyday English', 'Student', 'Salesperson'],
    visualPosition: 'right center'
  },
  {
    id: "vocab-11",
    word: "Empathetic",
    phonetic: "/ˌem.pəˈθet.ɪk/",
    partOfSpeech: "adjective",
    meaning: "Showing an ability to understand and share the feelings and perspectives of another person.",
    example: "An empathetic leader listens actively to their colleagues before offering solutions.",
    category: "Daily Life",
    level: "Advanced",
    roles: ['Teacher', 'Salesperson', 'Everyday English'],
    visualPosition: 'center center'
  },
  {
    id: "vocab-12",
    word: "Synergy",
    phonetic: "/ˈsɪn.ə.dʒi/",
    partOfSpeech: "noun",
    meaning: "The interaction or cooperation of two or more organizations or people to produce a combined effect greater than the sum of their separate effects.",
    example: "The synergy between design and engineering enabled us to ship the product weeks ahead of time.",
    category: "Workplace",
    level: "Advanced",
    roles: ['Working Professional', 'Developer', 'Salesperson'],
    visualPosition: 'center center'
  },
  {
    id: 'vocab-13', word: 'Credential', phonetic: '/krəˈden.ʃəl/', partOfSpeech: 'noun',
    meaning: 'A qualification, achievement, or document that shows a person is suitable for a role.',
    example: 'She highlighted the credentials that matched the position during her interview.', category: 'Interview', level: 'Intermediate',
    roles: ['Job Seeker', 'Student'], visualPosition: 'left center'
  },
  {
    id: 'vocab-14', word: 'Accomplishment', phonetic: '/əˈkʌm.plɪʃ.mənt/', partOfSpeech: 'noun',
    meaning: 'Something successful that you have achieved through effort or skill.',
    example: 'Prepare one accomplishment that shows how you solved a problem.', category: 'Interview', level: 'Intermediate',
    roles: ['Job Seeker', 'Student'], visualPosition: 'left center'
  },
  {
    id: 'vocab-15', word: 'Symptoms', phonetic: '/ˈsɪmp.təmz/', partOfSpeech: 'noun',
    meaning: 'Changes in the body or mind that may show a health condition.',
    example: 'The nurse asked the patient to describe the symptoms clearly.', category: 'Healthcare', level: 'Beginner',
    roles: ['Healthcare Professional'], visualPosition: 'right center'
  },
  {
    id: 'vocab-16', word: 'Consent', phonetic: '/kənˈsent/', partOfSpeech: 'noun',
    meaning: 'Permission that a person gives after understanding what will happen.',
    example: 'Please confirm that the patient has given consent for the procedure.', category: 'Healthcare', level: 'Advanced',
    roles: ['Healthcare Professional'], visualPosition: 'right center'
  },
  {
    id: 'vocab-17', word: 'Resolution', phonetic: '/ˌrez.əˈluː.ʃən/', partOfSpeech: 'noun',
    meaning: 'The action or process of solving a problem or complaint.',
    example: 'I will work with you to find a quick resolution to this issue.', category: 'Customer Service', level: 'Intermediate',
    roles: ['Customer Support Specialist'], visualPosition: 'center center'
  },
  {
    id: 'vocab-18', word: 'Clarify', phonetic: '/ˈklær.ɪ.faɪ/', partOfSpeech: 'verb',
    meaning: 'To make an idea, request, or situation easier to understand.',
    example: 'Could you clarify which step caused the problem?', category: 'Customer Service', level: 'Beginner',
    roles: ['Customer Support Specialist'], visualPosition: 'center center'
  },
  {
    id: 'vocab-19', word: 'Value proposition', phonetic: '/ˈvæl.juː ˌprɒp.əˈzɪʃ.ən/', partOfSpeech: 'noun phrase',
    meaning: 'A clear statement of why a customer should choose a product or service.',
    example: 'Our value proposition is simple: faster setup and better support.', category: 'Business', level: 'Advanced',
    roles: ['Entrepreneur', 'Salesperson'], visualPosition: 'center center'
  },
  {
    id: 'vocab-20', word: 'Pitch', phonetic: '/pɪtʃ/', partOfSpeech: 'noun / verb',
    meaning: 'A short, persuasive presentation of an idea, product, or business.',
    example: 'Practise your pitch until you can explain the idea in one minute.', category: 'Business', level: 'Intermediate',
    roles: ['Entrepreneur', 'Salesperson'], visualPosition: 'center center'
  },
  {
    id: 'vocab-21', word: 'Availability', phonetic: '/əˌveɪ.ləˈbɪl.ə.ti/', partOfSpeech: 'noun',
    meaning: 'The time when a room, service, or person is free and ready to use.',
    example: 'Let me check room availability for your preferred dates.', category: 'Hospitality', level: 'Beginner',
    roles: ['Hospitality Professional'], visualPosition: 'right center'
  },
  {
    id: 'vocab-22', word: 'Amenities', phonetic: '/əˈmiː.nə.tiz/', partOfSpeech: 'noun',
    meaning: 'Useful or enjoyable features provided for guests.',
    example: 'The hotel amenities include breakfast, Wi-Fi, and an airport shuttle.', category: 'Hospitality', level: 'Intermediate',
    roles: ['Hospitality Professional'], visualPosition: 'right center'
  },
  {
    id: 'vocab-23', word: 'Methodology', phonetic: '/ˌmeθ.əˈdɒl.ə.dʒi/', partOfSpeech: 'noun',
    meaning: 'A system of methods used for research, study, or analysis.',
    example: 'The researcher explained the methodology before presenting the results.', category: 'Academic', level: 'Advanced',
    roles: ['Researcher', 'Teacher', 'Student'], visualPosition: 'left center'
  },
  {
    id: 'vocab-24', word: 'Evidence', phonetic: '/ˈev.ɪ.dəns/', partOfSpeech: 'noun',
    meaning: 'Facts or information that support a belief, conclusion, or argument.',
    example: 'Use evidence from the article to support your opinion.', category: 'Academic', level: 'Intermediate',
    roles: ['Researcher', 'Teacher', 'Student'], visualPosition: 'left center'
  }
];

export const roleLearningPlans: RoleLearningPlan[] = [
  {
    role: 'Student',
    label: 'Student English',
    description: 'Present, discuss and write with confidence in class and interviews.',
    dailyMission: 'Explain one idea from your studies in 60 seconds.',
    vocabularyIds: ['vocab-1', 'vocab-4', 'vocab-13', 'vocab-14', 'vocab-24'],
    scenarioLabel: 'Class discussion',
    skills: ['Present ideas', 'Academic vocabulary', 'Interview answers'],
    weeklyOutcome: 'Lead a two-minute class discussion with clear reasons and examples.',
  },
  {
    role: 'Working Professional',
    label: 'Workplace English',
    description: 'Lead meetings, share updates and build confident professional communication.',
    dailyMission: 'Give a short work update using one new phrase.',
    vocabularyIds: ['vocab-1', 'vocab-2', 'vocab-3', 'vocab-6', 'vocab-12'],
    scenarioLabel: 'Team stand-up',
    skills: ['Meeting updates', 'Professional tone', 'Clear priorities'],
    weeklyOutcome: 'Give a confident work update and answer one follow-up question.',
  },
  {
    role: 'Teacher',
    label: 'Teacher English',
    description: 'Explain ideas simply, support learners and communicate with clarity.',
    dailyMission: 'Teach one small concept aloud in two clear sentences.',
    vocabularyIds: ['vocab-1', 'vocab-2', 'vocab-11', 'vocab-23', 'vocab-24'],
    scenarioLabel: 'Classroom explanation',
    skills: ['Clear explanations', 'Supportive feedback', 'Academic language'],
    weeklyOutcome: 'Explain a new concept clearly and check learner understanding.',
  },
  {
    role: 'Developer',
    label: 'Developer English',
    description: 'Discuss technical work, collaborate across teams and present your decisions.',
    dailyMission: 'Explain a feature decision in plain English.',
    vocabularyIds: ['vocab-2', 'vocab-3', 'vocab-6', 'vocab-12'],
    scenarioLabel: 'Technical stand-up',
    skills: ['Technical updates', 'Problem explanation', 'Cross-team communication'],
    weeklyOutcome: 'Explain a technical decision to a non-technical colleague.',
  },
  {
    role: 'Salesperson',
    label: 'Sales English',
    description: 'Understand customers, build rapport and make your message persuasive.',
    dailyMission: 'Practice a 30-second introduction to a customer.',
    vocabularyIds: ['vocab-4', 'vocab-8', 'vocab-11', 'vocab-19', 'vocab-20'],
    scenarioLabel: 'Customer discovery',
    skills: ['Discovery questions', 'Value language', 'Confident closing'],
    weeklyOutcome: 'Run a short discovery call and present a relevant solution.',
  },
  {
    role: 'Job Seeker',
    label: 'Career English',
    description: 'Build answers that make your experience, strengths and goals easy to understand.',
    dailyMission: 'Answer one interview question using a real accomplishment.',
    vocabularyIds: ['vocab-1', 'vocab-4', 'vocab-13', 'vocab-14', 'vocab-5'],
    scenarioLabel: 'Job interview',
    skills: ['Interview stories', 'Strong introductions', 'Salary and role questions'],
    weeklyOutcome: 'Deliver a confident 60-second introduction for your next interview.',
  },
  {
    role: 'Healthcare Professional',
    label: 'Healthcare English',
    description: 'Communicate with patients and colleagues using calm, clear, respectful language.',
    dailyMission: 'Practise explaining one care step in plain, empathetic English.',
    vocabularyIds: ['vocab-15', 'vocab-16', 'vocab-11', 'vocab-2'],
    scenarioLabel: 'Patient conversation',
    skills: ['Patient explanations', 'Empathy', 'Care-team handovers'],
    weeklyOutcome: 'Explain a care plan clearly while checking a patient’s understanding.',
  },
  {
    role: 'Customer Support Specialist',
    label: 'Customer Support English',
    description: 'Resolve issues with empathy, clarity and professional confidence.',
    dailyMission: 'Turn one customer complaint into a helpful, solution-focused response.',
    vocabularyIds: ['vocab-17', 'vocab-18', 'vocab-11', 'vocab-8'],
    scenarioLabel: 'Support call',
    skills: ['Active listening', 'Problem resolution', 'Polite escalation'],
    weeklyOutcome: 'Handle a complete support conversation from greeting to resolution.',
  },
  {
    role: 'Entrepreneur',
    label: 'Business Builder English',
    description: 'Pitch ideas, speak with customers and make decisions with confidence.',
    dailyMission: 'Describe your idea, customer and value in three clear sentences.',
    vocabularyIds: ['vocab-19', 'vocab-20', 'vocab-2', 'vocab-12'],
    scenarioLabel: 'Investor pitch',
    skills: ['Pitching', 'Negotiation', 'Customer conversations'],
    weeklyOutcome: 'Give a clear one-minute pitch and respond to a customer question.',
  },
  {
    role: 'Hospitality Professional',
    label: 'Hospitality English',
    description: 'Welcome guests, solve requests and create warm, professional service moments.',
    dailyMission: 'Practise one welcoming phrase and one solution for a guest request.',
    vocabularyIds: ['vocab-7', 'vocab-21', 'vocab-22', 'vocab-11'],
    scenarioLabel: 'Guest welcome',
    skills: ['Guest service', 'Polite requests', 'Handling concerns'],
    weeklyOutcome: 'Confidently complete a guest check-in and resolve one request.',
  },
  {
    role: 'Researcher',
    label: 'Research English',
    description: 'Present evidence, explain methods and discuss ideas with academic confidence.',
    dailyMission: 'Summarize one finding using evidence and one clear conclusion.',
    vocabularyIds: ['vocab-23', 'vocab-24', 'vocab-1', 'vocab-6'],
    scenarioLabel: 'Research presentation',
    skills: ['Presenting findings', 'Academic discussion', 'Clear summaries'],
    weeklyOutcome: 'Present a concise research finding and answer a question about it.',
  },
  {
    role: 'Everyday English',
    label: 'Everyday English',
    description: 'Build confidence for travel, friendships and daily conversations.',
    dailyMission: 'Describe one moment from your day in English.',
    vocabularyIds: ['vocab-7', 'vocab-9', 'vocab-10', 'vocab-11'],
    scenarioLabel: 'Everyday conversation',
    skills: ['Natural conversations', 'Travel confidence', 'Making friends'],
    weeklyOutcome: 'Have a relaxed five-minute conversation about your day or plans.',
  },
];

