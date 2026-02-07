import React from 'react';

function LeaderboardPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Leaderboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          See how you rank against other learners in the community
        </p>
        <div className="mt-8 p-8 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center">
          <h2 className="text-xl font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
            🚧 Coming Soon!
          </h2>
          <p className="text-yellow-600 dark:text-yellow-300">
            Global and category-specific leaderboards with XP, streaks, and achievements
          </p>
        </div>
      </div>
    </div>
  );
}

export default LeaderboardPage;