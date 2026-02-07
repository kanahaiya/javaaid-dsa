import React, { useState } from 'react';
import { PlayIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

interface TestCase {
  id: string;
  input: Record<string, any>;
  expectedOutput: any;
  isHidden?: boolean;
  isEdgeCase?: boolean;
  explanation?: string;
}

interface Solution {
  language: string;
  code: string;
  explanation: string;
  timeComplexity: string;
  spaceComplexity: string;
}

interface CodePlaygroundProps {
  problemTitle: string;
  problemDescription: string;
  solutions: Solution[];
  testCases: TestCase[];
  constraints?: string[];
  hints?: string[];
}

interface TestResult {
  testId: string;
  passed: boolean;
  actualOutput?: any;
  expectedOutput: any;
  executionTime?: number;
  error?: string;
}

function CodePlayground({
  problemTitle,
  problemDescription,
  solutions,
  testCases,
  constraints = [],
  hints = []
}: CodePlaygroundProps) {
  const [activeLanguage, setActiveLanguage] = useState<string>(solutions[0]?.language || 'java');
  const [code, setCode] = useState<string>(solutions.find(s => s.language === activeLanguage)?.code || '');
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [showHints, setShowHints] = useState(false);

  const handleLanguageChange = (language: string) => {
    setActiveLanguage(language);
    const solution = solutions.find(s => s.language === language);
    setCode(solution?.code || '');
    setTestResults([]); // Clear previous results
  };

  const runCode = async () => {
    setIsRunning(true);
    setTestResults([]);

    try {
      // Simulate code execution - in a real app, this would call the backend
      const results: TestResult[] = [];
      
      for (const testCase of testCases.filter(tc => !tc.isHidden)) {
        // Simulate execution delay
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // Mock test execution - in reality, this would execute the code
        const mockResult: TestResult = {
          testId: testCase.id,
          passed: Math.random() > 0.3, // 70% pass rate for demo
          actualOutput: testCase.expectedOutput, // Mock - would be actual execution result
          expectedOutput: testCase.expectedOutput,
          executionTime: Math.floor(Math.random() * 100) + 10, // Mock execution time
        };

        // Add some realistic failures for demo
        if (testCase.isEdgeCase && Math.random() > 0.6) {
          mockResult.passed = false;
          mockResult.actualOutput = "Error: Array index out of bounds";
          mockResult.error = "IndexOutOfBoundsException";
        }

        results.push(mockResult);
      }

      setTestResults(results);
      
      const passedCount = results.filter(r => r.passed).length;
      const totalCount = results.length;
      
      if (passedCount === totalCount) {
        toast.success(`All ${totalCount} test cases passed! 🎉`);
      } else {
        toast.error(`${passedCount}/${totalCount} test cases passed`);
      }
      
    } catch (error) {
      toast.error('Failed to execute code');
      console.error('Code execution error:', error);
    } finally {
      setIsRunning(false);
    }
  };

  const getLanguageDisplayName = (lang: string) => {
    const names: Record<string, string> = {
      java: 'Java',
      python: 'Python',
      c: 'C',
      javascript: 'JavaScript',
      cpp: 'C++'
    };
    return names[lang] || lang.charAt(0).toUpperCase() + lang.slice(1);
  };

  const currentSolution = solutions.find(s => s.language === activeLanguage);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {problemTitle}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {problemDescription}
        </p>
        
        {/* Constraints */}
        {constraints.length > 0 && (
          <div className="mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Constraints:</h4>
            <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              {constraints.map((constraint, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{constraint}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Hints */}
        {hints.length > 0 && (
          <div className="mb-4">
            <button
              onClick={() => setShowHints(!showHints)}
              className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
            >
              {showHints ? 'Hide' : 'Show'} Hints ({hints.length})
            </button>
            {showHints && (
              <ul className="mt-2 text-sm text-gray-600 dark:text-gray-400 space-y-1">
                {hints.map((hint, idx) => (
                  <li key={idx} className="flex items-start p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                    <span className="mr-2">💡</span>
                    <span>{hint}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-0">
        {/* Code Editor */}
        <div className="p-6 border-r border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-900 dark:text-gray-100">Code Editor</h4>
            
            {/* Language Selector */}
            <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {solutions.map((solution) => (
                <button
                  key={solution.language}
                  onClick={() => handleLanguageChange(solution.language)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                    activeLanguage === solution.language
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                  }`}
                >
                  {getLanguageDisplayName(solution.language)}
                </button>
              ))}
            </div>
          </div>

          {/* Code Textarea */}
          <div className="mb-4">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-64 p-4 font-mono text-sm bg-gray-900 text-gray-100 rounded-lg border border-gray-600 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 resize-none"
              placeholder="Write your solution here..."
              spellCheck={false}
            />
          </div>

          {/* Run Button */}
          <button
            onClick={runCode}
            disabled={isRunning || !code.trim()}
            className="w-full btn-primary flex items-center justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRunning ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Running...
              </>
            ) : (
              <>
                <PlayIcon className="h-4 w-4 mr-2" />
                Run Code
              </>
            )}
          </button>

          {/* Solution Info */}
          {currentSolution && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Solution Info</h5>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Time:</span>
                  <span className="ml-2 font-mono text-green-600 dark:text-green-400">
                    {currentSolution.timeComplexity}
                  </span>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Space:</span>
                  <span className="ml-2 font-mono text-blue-600 dark:text-blue-400">
                    {currentSolution.spaceComplexity}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Test Results */}
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Test Results</h4>
          
          {testResults.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <PlayIcon className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p>Run your code to see test results</p>
            </div>
          ) : (
            <div className="space-y-3">
              {testResults.map((result, idx) => {
                const testCase = testCases.find(tc => tc.id === result.testId);
                return (
                  <div
                    key={result.testId}
                    className={`p-4 rounded-lg border ${
                      result.passed
                        ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                        : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        {result.passed ? (
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2" />
                        ) : (
                          <XCircleIcon className="h-5 w-5 text-red-500 mr-2" />
                        )}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Test Case {idx + 1}
                          {testCase?.isEdgeCase && (
                            <span className="ml-2 text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded">
                              Edge Case
                            </span>
                          )}
                        </span>
                      </div>
                      {result.executionTime && (
                        <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                          <ClockIcon className="h-3 w-3 mr-1" />
                          {result.executionTime}ms
                        </div>
                      )}
                    </div>
                    
                    <div className="text-sm space-y-1">
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Input: </span>
                        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs">
                          {JSON.stringify(testCase?.input)}
                        </code>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Expected: </span>
                        <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs">
                          {JSON.stringify(result.expectedOutput)}
                        </code>
                      </div>
                      {!result.passed && (
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Actual: </span>
                          <code className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-xs">
                            {JSON.stringify(result.actualOutput)}
                          </code>
                        </div>
                      )}
                      {result.error && (
                        <div className="text-red-600 dark:text-red-400 text-xs mt-1">
                          Error: {result.error}
                        </div>
                      )}
                      {testCase?.explanation && (
                        <div className="text-gray-600 dark:text-gray-400 text-xs mt-1">
                          {testCase.explanation}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              
              {/* Summary */}
              <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  <strong>Summary:</strong> {testResults.filter(r => r.passed).length} / {testResults.length} tests passed
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CodePlayground;



