// Shared TypeScript types for the JavaAid DSA platform

export type Language = 'java' | 'python' | 'c';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type PatternCategory = 
  | 'two-pointers' 
  | 'sliding-window' 
  | 'binary-search' 
  | 'dynamic-programming' 
  | 'graph-algorithms' 
  | 'tree-traversal' 
  | 'backtracking' 
  | 'greedy' 
  | 'union-find' 
  | 'advanced-data-structures';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  xp: number;
  level: number;
  streak: number;
  badges: Badge[];
  preferences: UserPreferences;
  progress: UserProgress;
  createdAt: Date;
  lastActive: Date;
}

export interface UserPreferences {
  defaultLanguage: Language;
  theme: 'light' | 'dark' | 'auto';
  dyslexicFont: boolean;
  highContrast: boolean;
  keyboardNavigation: boolean;
  autoSave: boolean;
  difficultyMode: Difficulty;
}

export interface UserProgress {
  completedLessons: string[];
  currentStreak: number;
  longestStreak: number;
  totalXP: number;
  patternMastery: Record<PatternCategory, number>; // 0-100 mastery percentage
  weakAreas: PatternCategory[];
  recommendedNext: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'pattern' | 'streak' | 'achievement' | 'community';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlockedAt?: Date;
}

export interface CodeSolution {
  language: Language;
  code: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
  keyPoints: string[];
  commonMistakes: string[];
}

export interface TestCase {
  id: string;
  input: any;
  expectedOutput: any;
  explanation?: string;
  isHidden: boolean;
  isEdgeCase: boolean;
}

export interface VisualizationStep {
  id: string;
  stepNumber: number;
  description: string;
  variables: Record<string, any>;
  highlights: string[]; // Array of variable names or code lines to highlight
  callStack?: string[];
  memoryState?: Record<string, any>;
  explanation: string;
}

export interface InteractiveExample {
  id: string;
  title: string;
  description: string;
  initialInput: any;
  steps: VisualizationStep[];
  canModifyInput: boolean;
  hints: string[];
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  constraints: string[];
  examples: {
    input: any;
    output: any;
    explanation?: string;
  }[];
  testCases: TestCase[];
  solutions: CodeSolution[];
  hints: string[];
  followUps: string[];
  relatedProblems: string[];
}

export interface Lesson {
  id: string;
  title: string;
  category: PatternCategory;
  difficulty: Difficulty;
  estimatedTime: number; // minutes
  
  // Core Content
  overview: {
    summary: string;
    useCases: string[];
    prerequisites: string[];
  };
  
  definition: {
    concept: string;
    intuition: string;
    realWorldContext: string;
  };
  
  whenAndWhy: {
    decisionChecklist: string[];
    commonTriggers: string[];
    alternatives: string[];
  };
  
  visualExplanation: {
    flowcharts: string[]; // URLs or SVG content
    diagrams: string[];
    pseudoCode: string;
    keyInsights: string[];
  };
  
  interactiveExample: InteractiveExample;
  
  complexity: {
    timeComplexity: string;
    spaceComplexity: string;
    tradeoffs: string[];
    whenSuboptimal: string[];
  };
  
  canonicalProblems: Problem[];
  
  solutions: CodeSolution[];
  
  interviewFollowUps: {
    variations: string[];
    optimizations: string[];
    boundaryScenarios: string[];
    tradeoffQuestions: string[];
  };
  
  commonMistakes: {
    mistake: string;
    correction: string;
    explanation: string;
  }[];
  
  practiceProblems: {
    easy: Problem[];
    medium: Problem[];
    hard: Problem[];
    bugFixes: Problem[];
  };

  quickRecap?: {
    flashcards: {
      question: string;
      answer: string;
    }[];
    multipleChoice: {
      question: string;
      options: string[];
      correct: number;
      explanation: string;
    }[];
  };
  
  // Metadata
  xpReward: number;
  prerequisites: string[];
  nextRecommendations: string[];
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Quiz {
  id: string;
  lessonId: string;
  questions: QuizQuestion[];
  passingScore: number;
  timeLimit?: number; // seconds
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'code-completion' | 'drag-drop' | 'true-false';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  difficulty: Difficulty;
  points: number;
}

export interface CodeExecution {
  id: string;
  language: Language;
  code: string;
  input?: string;
  output?: string;
  error?: string;
  executionTime?: number;
  memoryUsage?: number;
  status: 'pending' | 'running' | 'completed' | 'error' | 'timeout';
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedDuration: number; // hours
  lessons: string[]; // lesson IDs in order
  prerequisites: string[];
  outcomes: string[];
  isRecommended: boolean;
}

export interface Community {
  discussions: Discussion[];
  solutionGallery: SharedSolution[];
  leaderboards: Leaderboard[];
}

export interface Discussion {
  id: string;
  lessonId?: string;
  problemId?: string;
  title: string;
  content: string;
  author: User;
  replies: Reply[];
  votes: number;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Reply {
  id: string;
  content: string;
  author: User;
  votes: number;
  createdAt: Date;
}

export interface SharedSolution {
  id: string;
  problemId: string;
  language: Language;
  code: string;
  explanation: string;
  author: User;
  votes: number;
  isVerified: boolean;
  performance: {
    timeComplexity: string;
    spaceComplexity: string;
    runtime?: number;
    memoryUsage?: number;
  };
  createdAt: Date;
}

export interface Leaderboard {
  id: string;
  type: 'global' | 'weekly' | 'monthly' | 'pattern-specific';
  entries: LeaderboardEntry[];
  updatedAt: Date;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  score: number;
  metric: 'xp' | 'problems-solved' | 'streak' | 'pattern-mastery';
}

export interface SpacedRepetition {
  id: string;
  userId: string;
  lessonId: string;
  nextReview: Date;
  interval: number; // days
  easeFactor: number;
  repetitions: number;
  lastReviewed?: Date;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: PatternCategory;
  difficulty: Difficulty;
  tags: string[];
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// Real-time Events
export interface WebSocketEvent {
  type: string;
  payload: any;
  timestamp: Date;
  userId?: string;
}

export interface CollaborativeSession {
  id: string;
  lessonId: string;
  participants: User[];
  host: User;
  isActive: boolean;
  createdAt: Date;
}

// Analytics Types
export interface LearningAnalytics {
  userId: string;
  sessionDuration: number;
  lessonsCompleted: number;
  problemsSolved: number;
  averageAttempts: number;
  strongPatterns: PatternCategory[];
  weakPatterns: PatternCategory[];
  learningVelocity: number;
  retentionRate: number;
}

export interface SystemMetrics {
  activeUsers: number;
  totalLessons: number;
  totalProblems: number;
  averageSessionTime: number;
  completionRates: Record<Difficulty, number>;
  popularPatterns: PatternCategory[];
}

