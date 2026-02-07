import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  BookOpenIcon, 
  CodeBracketIcon, 
  TrophyIcon, 
  FireIcon,
  AcademicCapIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

function HomePage() {
  const { user } = useAuth();

  const quickStats = [
    {
      name: 'Lessons Completed',
      value: user?.progress?.completedLessons?.length || 0,
      icon: BookOpenIcon,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900/20'
    },
    {
      name: 'Current Streak',
      value: `${user?.streak || 0} days`,
      icon: FireIcon,
      color: 'text-orange-600',
      bg: 'bg-orange-100 dark:bg-orange-900/20'
    },
    {
      name: 'Total XP',
      value: user?.xp || 0,
      icon: TrophyIcon,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100 dark:bg-yellow-900/20'
    },
    {
      name: 'Current Level',
      value: user?.level || 1,
      icon: AcademicCapIcon,
      color: 'text-purple-600',
      bg: 'bg-purple-100 dark:bg-purple-900/20'
    }
  ];

  const recentLessons = [
    {
      id: 'two-pointers-intro',
      title: 'Two Pointers Technique',
      category: 'Two Pointers',
      difficulty: 'Easy',
      progress: 100,
      timeSpent: '45 min'
    },
    {
      id: 'sliding-window-intro',
      title: 'Sliding Window Pattern',
      category: 'Sliding Window',
      difficulty: 'Medium',
      progress: 60,
      timeSpent: '30 min'
    },
    {
      id: 'binary-search-intro',
      title: 'Binary Search Fundamentals',
      category: 'Binary Search',
      difficulty: 'Easy',
      progress: 0,
      timeSpent: '0 min'
    }
  ];

  const recommendedActions = [
    {
      title: 'Continue Learning',
      description: 'Pick up where you left off with Sliding Window',
      action: 'Resume Lesson',
      href: '/lessons/sliding-window-intro',
      icon: BookOpenIcon,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Practice Coding',
      description: 'Try the interactive playground with multi-language support',
      action: 'Open Playground',
      href: '/playground',
      icon: CodeBracketIcon,
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      title: 'Check Leaderboard',
      description: 'See how you rank against other learners',
      action: 'View Rankings',
      href: '/leaderboard',
      icon: TrophyIcon,
      color: 'bg-yellow-600 hover:bg-yellow-700'
    }
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Welcome back, {user?.username}! 👋
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Ready to continue your coding interview preparation journey?
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {quickStats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {stat.name}
                </p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {stat.value}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Recent Lessons
              </h2>
              <Link 
                to="/lessons" 
                className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center"
              >
                View all
                <ArrowRightIcon className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recentLessons.map((lesson) => (
                <div key={lesson.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-gray-100">
                      {lesson.title}
                    </h3>
                    <div className="flex items-center space-x-4 mt-1">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {lesson.category}
                      </span>
                      <span className={`badge ${
                        lesson.difficulty === 'Easy' ? 'badge-easy' :
                        lesson.difficulty === 'Medium' ? 'badge-medium' : 'badge-hard'
                      }`}>
                        {lesson.difficulty}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {lesson.timeSpent}
                      </span>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="mt-2">
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                        <span>Progress</span>
                        <span>{lesson.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${lesson.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  
                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="ml-4 btn-primary text-sm px-4 py-2"
                  >
                    {lesson.progress === 0 ? 'Start' : lesson.progress === 100 ? 'Review' : 'Continue'}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recommended Actions */}
        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
              Recommended Actions
            </h2>
            
            <div className="space-y-4">
              {recommendedActions.map((action, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <div className="flex items-start">
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <action.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="ml-3 flex-1">
                      <h3 className="font-medium text-gray-900 dark:text-gray-100">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {action.description}
                      </p>
                      <Link
                        to={action.href}
                        className="inline-flex items-center text-sm font-medium text-primary-600 hover:text-primary-700 mt-2"
                      >
                        {action.action}
                        <ArrowRightIcon className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Goal */}
          <div className="card mt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Daily Goal
            </h3>
            <div className="text-center">
              <div className="relative w-20 h-20 mx-auto mb-4">
                <svg className="w-20 h-20 transform -rotate-90">
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="transparent"
                    className="text-gray-200 dark:text-gray-700"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    stroke="currentColor"
                    strokeWidth="6"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 30}`}
                    strokeDashoffset={`${2 * Math.PI * 30 * (1 - 0.6)}`}
                    className="text-primary-600"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-900 dark:text-gray-100">60%</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                3 of 5 problems solved today
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                Keep going! You're doing great.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
