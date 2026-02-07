import React from 'react';

function ProfilePage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          User Profile
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Manage your profile, preferences, and learning analytics
        </p>
        <div className="mt-8 p-8 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
          <h2 className="text-xl font-semibold text-purple-800 dark:text-purple-200 mb-2">
            🚧 Coming Soon!
          </h2>
          <p className="text-purple-600 dark:text-purple-300">
            Comprehensive profile management with learning analytics and preferences
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;