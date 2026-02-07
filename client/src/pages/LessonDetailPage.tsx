import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ClockIcon, 
  StarIcon, 
  AcademicCapIcon,
  CodeBracketIcon,
  LightBulbIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon,
  PlayIcon
} from '@heroicons/react/24/outline';
import { Lesson } from '../../../shared/types';
import * as api from '../utils/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import InteractiveVisualization from '../components/lesson/InteractiveVisualization';
import CodePlayground from '../components/lesson/CodePlayground';
import FlashcardQuiz from '../components/lesson/FlashcardQuiz';
import EnhancedInteractiveLearning from '../components/lesson/EnhancedInteractiveLearning';
import { twoPointersChallenges, slidingWindowChallenges } from '../data/practiceData';
import toast from 'react-hot-toast';

function LessonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const fetchLesson = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const lessonData = await api.getLesson(id);
        setLesson(lessonData);
      } catch (error) {
        console.error('Failed to fetch lesson:', error);
        toast.error('Failed to load lesson');
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Lesson Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            The lesson you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/lessons" className="btn-primary">
            Back to Lessons
          </Link>
        </div>
      </div>
    );
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200';
    }
  };


  const sections = [
    { id: 'overview', label: 'Overview', icon: AcademicCapIcon },
    { id: 'definition', label: 'Definition', icon: LightBulbIcon },
    { id: 'visual', label: 'Visual Guide', icon: PlayIcon },
    { id: 'interactive', label: 'Interactive Practice', icon: StarIcon },
    { id: 'solutions', label: 'Solutions', icon: CodeBracketIcon },
    { id: 'practice', label: 'Practice', icon: StarIcon },
    { id: 'quiz', label: 'Quick Recap', icon: CheckCircleIcon },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link 
                to="/lessons" 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {lesson.title}
                </h1>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`badge ${getDifficultyColor(lesson.difficulty)}`}>
                    {lesson.difficulty}
                  </span>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {lesson.estimatedTime} min
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <StarIcon className="h-4 w-4 mr-1" />
                    {lesson.xpReward} XP
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card sticky top-6">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Lesson Sections
              </h3>
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-colors ${
                        activeSection === section.id
                          ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-200'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <Icon className="h-4 w-4 mr-3" />
                      {section.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Overview Section */}
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Overview
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    {lesson.overview.summary}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Use Cases
                      </h3>
                      <ul className="space-y-2">
                        {lesson.overview.useCases.map((useCase, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-400">{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Prerequisites
                      </h3>
                      <ul className="space-y-2">
                        {lesson.overview.prerequisites.map((prereq, idx) => (
                          <li key={idx} className="flex items-start">
                            <AcademicCapIcon className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-400">{prereq}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Definition Section */}
            {activeSection === 'definition' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Definition & Core Concept
                  </h2>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                        What is {lesson.title}?
                      </h3>
                      <p className="text-blue-800 dark:text-blue-300">
                        {lesson.definition.concept}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h3 className="font-semibold text-green-900 dark:text-green-200 mb-2">
                        Intuition
                      </h3>
                      <p className="text-green-800 dark:text-green-300">
                        {lesson.definition.intuition}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                      <h3 className="font-semibold text-purple-900 dark:text-purple-200 mb-2">
                        Real-World Context
                      </h3>
                      <p className="text-purple-800 dark:text-purple-300">
                        {lesson.definition.realWorldContext}
                      </p>
                    </div>
                  </div>
                </div>

                {/* When & Why Section */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    When & Why to Use
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Decision Checklist
                      </h3>
                      <ul className="space-y-2">
                        {lesson.whenAndWhy.decisionChecklist.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-400">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                        Common Triggers
                      </h3>
                      <ul className="space-y-2">
                        {lesson.whenAndWhy.commonTriggers.map((trigger, idx) => (
                          <li key={idx} className="flex items-start">
                            <LightBulbIcon className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                            <span className="text-gray-600 dark:text-gray-400">"{trigger}"</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Visual Guide Section */}
            {activeSection === 'visual' && (
              <div className="space-y-6">
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Visual Explanation
                  </h2>
                  
                  {/* Pseudocode */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                      Algorithm Pseudocode
                    </h3>
                    <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                      <pre className="text-sm text-gray-100">
                        <code>{lesson.visualExplanation.pseudoCode}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Key Insights */}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
                      Key Insights
                    </h3>
                    <div className="grid gap-3">
                      {lesson.visualExplanation.keyInsights.map((insight, idx) => (
                        <div key={idx} className="flex items-start p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <LightBulbIcon className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                          <span className="text-blue-800 dark:text-blue-300">{insight}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Interactive Example */}
                {lesson.interactiveExample && (
                  <InteractiveVisualization
                    title={lesson.interactiveExample.title}
                    description={lesson.interactiveExample.description}
                    initialInput={lesson.interactiveExample.initialInput}
                    steps={lesson.interactiveExample.steps}
                    canModifyInput={lesson.interactiveExample.canModifyInput}
                  />
                )}
              </div>
            )}

            {/* Interactive Practice Section */}
            {activeSection === 'interactive' && (
              <div className="space-y-6">
                <EnhancedInteractiveLearning
                  title="Interactive Practice Challenges"
                  description="Test your understanding with hands-on challenges that adapt to your learning pace."
                  challenges={lesson.category === 'two-pointers' ? twoPointersChallenges : slidingWindowChallenges}
                  algorithmType={lesson.category === 'two-pointers' ? 'two-pointers' : 'sliding-window'}
                />
              </div>
            )}

            {/* Solutions Section */}
            {activeSection === 'solutions' && (
              <div className="space-y-6">
                {/* Code Playground */}
                {lesson.canonicalProblems?.[0] && (
                  <CodePlayground
                    problemTitle={lesson.canonicalProblems[0].title}
                    problemDescription={lesson.canonicalProblems[0].description}
                    solutions={lesson.canonicalProblems[0].solutions}
                    testCases={lesson.canonicalProblems[0].testCases}
                    constraints={lesson.canonicalProblems[0].constraints}
                    hints={lesson.canonicalProblems[0].hints}
                  />
                )}

                {/* Complexity Analysis */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Complexity Analysis
                  </h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <h3 className="font-semibold text-green-900 dark:text-green-200 mb-2">
                        Time Complexity
                      </h3>
                      <p className="text-green-800 dark:text-green-300">
                        {lesson.complexity.timeComplexity}
                      </p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                        Space Complexity
                      </h3>
                      <p className="text-blue-800 dark:text-blue-300">
                        {lesson.complexity.spaceComplexity}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Practice Section */}
            {activeSection === 'practice' && (
              <div className="space-y-6">
                {/* Common Mistakes */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Common Mistakes to Avoid
                  </h2>
                  <div className="space-y-4">
                    {lesson.commonMistakes.map((mistake, idx) => (
                      <div key={idx} className="border border-red-200 dark:border-red-800 rounded-lg p-4">
                        <div className="flex items-start">
                          <ExclamationTriangleIcon className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                          <div className="flex-1">
                            <h4 className="font-semibold text-red-900 dark:text-red-200 mb-2">
                              {mistake.mistake}
                            </h4>
                            <p className="text-red-800 dark:text-red-300 mb-2">
                              <strong>Correction:</strong> {mistake.correction}
                            </p>
                            <p className="text-red-700 dark:text-red-400 text-sm">
                              {mistake.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Problems */}
                <div className="card">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                    Related Problems
                  </h2>
                  <div className="grid gap-4">
                    {lesson.practiceProblems.easy.concat(lesson.practiceProblems.medium || []).map((problem, idx) => (
                      <div key={idx} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                              {problem.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                              {problem.description}
                            </p>
                          </div>
                          <span className={`badge ${getDifficultyColor(problem.difficulty)}`}>
                            {problem.difficulty}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quiz Section */}
            {activeSection === 'quiz' && (
              <div className="space-y-6">
                {lesson.quickRecap && (
                  <FlashcardQuiz
                    flashcards={lesson.quickRecap.flashcards}
                    multipleChoice={lesson.quickRecap.multipleChoice}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LessonDetailPage;