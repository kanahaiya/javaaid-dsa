import React from 'react';

function PlaygroundPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="card">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Code Playground
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Interactive multi-language code editor with execution capabilities
        </p>
        <div className="mt-8 p-8 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
          <h2 className="text-xl font-semibold text-green-800 dark:text-green-200 mb-2">
            🚧 Coming Soon!
          </h2>
          <p className="text-green-600 dark:text-green-300">
            Monaco Editor with Java, Python, and C support, plus real-time execution
          </p>
        </div>
      </div>
    </div>
  );
}

export default PlaygroundPage;