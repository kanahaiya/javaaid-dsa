import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  HomeIcon,
  BookOpenIcon,
  CodeBracketIcon,
  TrophyIcon,
  UsersIcon,
  ChartBarIcon,
  FireIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Lessons', href: '/lessons', icon: BookOpenIcon },
  { name: 'Playground', href: '/playground', icon: CodeBracketIcon },
  { name: 'Leaderboard', href: '/leaderboard', icon: TrophyIcon },
  { name: 'Community', href: '/community', icon: UsersIcon },
  { name: 'Analytics', href: '/analytics', icon: ChartBarIcon },
];

function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <div className="flex flex-col w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <AcademicCapIcon className="h-8 w-8 text-primary-600" />
          <span className="text-xl font-bold text-gradient">JavaAid DSA</span>
        </div>
      </div>

      {/* User Stats */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
            <span className="text-primary-600 dark:text-primary-400 font-semibold">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </span>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
              {user?.username || 'User'}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">
              Level {user?.level || 1}
            </div>
          </div>
        </div>
        
        {/* XP Progress */}
        <div className="mb-2">
          <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
            <span>XP Progress</span>
            <span>{user?.xp || 0} / {((user?.level || 1) * 1000)}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${Math.min(100, ((user?.xp || 0) % 1000) / 10)}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Streak */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-1">
            <FireIcon className="h-4 w-4 text-orange-500" />
            <span className="text-gray-600 dark:text-gray-400">Streak</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            {user?.streak || 0} days
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-4 space-y-1">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`${
                isActive
                  ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 border-r-2 border-primary-600'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
              } group flex items-center px-3 py-2 text-sm font-medium rounded-l-lg transition-colors duration-200`}
            >
              <item.icon
                className={`${
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-400 group-hover:text-gray-500 dark:group-hover:text-gray-300'
                } mr-3 h-5 w-5`}
              />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="space-y-2">
          <button className="w-full btn-primary text-sm py-2">
            Start Learning
          </button>
          <button className="w-full btn-secondary text-sm py-2">
            Take Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
