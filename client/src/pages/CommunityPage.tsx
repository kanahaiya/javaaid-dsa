import React from 'react';

function CommunityPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Community
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Connect with other learners, share solutions, and get help
        </p>
        <div className="mt-8 p-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-center">
          <h2 className="text-xl font-semibold text-indigo-800 dark:text-indigo-200 mb-2">
            🚧 Coming Soon!
          </h2>
          <p className="text-indigo-600 dark:text-indigo-300">
            Discussion forums, solution sharing, and peer learning features
          </p>
        </div>
      </div>
    </div>
  );
}

export default CommunityPage;