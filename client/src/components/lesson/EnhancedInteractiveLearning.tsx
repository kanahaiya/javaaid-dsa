import React, { useState, useEffect, useCallback } from 'react';
import { 
  PlayIcon, 
  PauseIcon, 
  ArrowRightIcon, 
  ArrowLeftIcon, 
  ArrowPathIcon,
  LightBulbIcon,
  CheckCircleIcon,
  XCircleIcon,
  StarIcon,
  FireIcon,
  TrophyIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

interface Challenge {
  id: string;
  title: string;
  description: string;
  array: number[];
  target?: number;
  k?: number;
  expectedAnswer: any;
  difficulty: 'easy' | 'medium' | 'hard';
  hints: string[];
}

interface LearningStats {
  correctAnswers: number;
  totalAttempts: number;
  hintsUsed: number;
  timeSpent: number;
  streak: number;
}

interface EnhancedInteractiveLearningProps {
  title: string;
  description: string;
  challenges: Challenge[];
  algorithmType: 'two-pointers' | 'sliding-window';
}

function EnhancedInteractiveLearning({
  title,
  description,
  challenges,
  algorithmType
}: EnhancedInteractiveLearningProps) {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showHints, setShowHints] = useState(false);
  const [usedHints, setUsedHints] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [stats, setStats] = useState<LearningStats>({
    correctAnswers: 0,
    totalAttempts: 0,
    hintsUsed: 0,
    timeSpent: 0,
    streak: 0
  });
  const [startTime, setStartTime] = useState(Date.now());
  const [showCelebration, setShowCelebration] = useState(false);
  const [practiceMode, setPracticeMode] = useState<'guided' | 'challenge' | 'speedrun'>('guided');
  const [timeLimit, setTimeLimit] = useState<number | null>(null);
  const [remainingTime, setRemainingTime] = useState<number | null>(null);

  const challenge = challenges[currentChallenge];

  // Timer for speedrun mode
  useEffect(() => {
    if (practiceMode === 'speedrun' && timeLimit && remainingTime !== null && remainingTime > 0) {
      const timer = setInterval(() => {
        setRemainingTime(prev => prev ? prev - 1 : 0);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [practiceMode, timeLimit, remainingTime]);

  const handleSubmit = useCallback(() => {
    const timeSpent = Date.now() - startTime;
    const newStats = { ...stats };
    newStats.totalAttempts++;
    newStats.timeSpent += timeSpent;

    const userAnswerParsed = userAnswer.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
    const expectedAnswer = Array.isArray(challenge.expectedAnswer) 
      ? challenge.expectedAnswer 
      : [challenge.expectedAnswer];

    const correct = JSON.stringify(userAnswerParsed.sort()) === JSON.stringify(expectedAnswer.sort());
    
    if (correct) {
      newStats.correctAnswers++;
      newStats.streak++;
      setIsCorrect(true);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    } else {
      newStats.streak = 0;
      setIsCorrect(false);
    }

    setStats(newStats);
    setShowExplanation(true);
  }, [startTime, stats, userAnswer, challenge.expectedAnswer]);

  // Auto-submit when time runs out
  useEffect(() => {
    if (remainingTime === 0) {
      handleSubmit();
    }
  }, [remainingTime, handleSubmit]);

  const handleNextChallenge = () => {
    if (currentChallenge < challenges.length - 1) {
      setCurrentChallenge(currentChallenge + 1);
      resetChallenge();
    }
  };

  const handlePreviousChallenge = () => {
    if (currentChallenge > 0) {
      setCurrentChallenge(currentChallenge - 1);
      resetChallenge();
    }
  };

  const resetChallenge = () => {
    setUserAnswer('');
    setIsCorrect(null);
    setShowExplanation(false);
    setUsedHints([]);
    setStartTime(Date.now());
    if (practiceMode === 'speedrun') {
      setRemainingTime(timeLimit);
    }
  };

  const revealHint = (hintIndex: number) => {
    if (!usedHints.includes(hintIndex)) {
      setUsedHints([...usedHints, hintIndex]);
      setStats(prev => ({ ...prev, hintsUsed: prev.hintsUsed + 1 }));
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-200';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getAccuracyPercentage = () => {
    return stats.totalAttempts > 0 ? Math.round((stats.correctAnswers / stats.totalAttempts) * 100) : 0;
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${(seconds % 60).toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      {/* Header with Stats */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {description}
            </p>
          </div>
          
          {/* Stats Dashboard */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <TrophyIcon className="h-4 w-4 text-yellow-500" />
              <span className="text-gray-600 dark:text-gray-400">
                {getAccuracyPercentage()}%
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <FireIcon className="h-4 w-4 text-orange-500" />
              <span className="text-gray-600 dark:text-gray-400">
                {stats.streak}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <StarIcon className="h-4 w-4 text-blue-500" />
              <span className="text-gray-600 dark:text-gray-400">
                {stats.correctAnswers}/{stats.totalAttempts}
              </span>
            </div>
          </div>
        </div>

        {/* Practice Mode Selector */}
        <div className="flex space-x-2 mb-4">
          {(['guided', 'challenge', 'speedrun'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => {
                setPracticeMode(mode);
                if (mode === 'speedrun') {
                  setTimeLimit(60);
                  setRemainingTime(60);
                } else {
                  setTimeLimit(null);
                  setRemainingTime(null);
                }
                resetChallenge();
              }}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                practiceMode === mode
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>

        {/* Timer for Speedrun Mode */}
        {practiceMode === 'speedrun' && remainingTime !== null && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
            <div className="flex items-center justify-between">
              <span className="text-red-800 dark:text-red-200 font-medium">Time Remaining:</span>
              <span className={`font-mono text-lg ${remainingTime <= 10 ? 'text-red-600 animate-pulse' : 'text-red-800 dark:text-red-200'}`}>
                {Math.floor(remainingTime / 60)}:{(remainingTime % 60).toString().padStart(2, '0')}
              </span>
            </div>
            <div className="mt-2 w-full bg-red-200 dark:bg-red-800 rounded-full h-2">
              <div 
                className="bg-red-600 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${timeLimit ? (remainingTime / timeLimit) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* Challenge Content */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Challenge {currentChallenge + 1}: {challenge.title}
            </h4>
            <span className={`badge ${getDifficultyColor(challenge.difficulty)}`}>
              {challenge.difficulty}
            </span>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {currentChallenge + 1} / {challenges.length}
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {challenge.description}
        </p>

        {/* Array Visualization */}
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h5 className="font-medium text-gray-900 dark:text-gray-100 mb-3">Array:</h5>
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {challenge.array.map((value, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="w-12 h-12 flex items-center justify-center rounded-lg border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 font-mono font-bold text-gray-900 dark:text-gray-100"
              >
                {value}
              </motion.div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {challenge.array.map((_, index) => (
              <div key={index} className="w-12 text-center text-xs text-gray-500 dark:text-gray-400">
                {index}
              </div>
            ))}
          </div>
          
          {challenge.target && (
            <div className="mt-4 text-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Target Sum: </span>
              <span className="font-bold text-primary-600 dark:text-primary-400 text-lg">
                {challenge.target}
              </span>
            </div>
          )}
        </div>

        {/* Answer Input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Your Answer (comma-separated indices):
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              className="flex-1 input-field"
              placeholder="e.g., 0, 4"
              disabled={showExplanation}
            />
            <button
              onClick={handleSubmit}
              disabled={!userAnswer.trim() || showExplanation}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Submit
            </button>
          </div>
        </div>

        {/* Hints System */}
        <div className="mb-4">
          <button
            onClick={() => setShowHints(!showHints)}
            className="flex items-center space-x-2 text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
          >
            {showHints ? <EyeSlashIcon className="h-4 w-4" /> : <EyeIcon className="h-4 w-4" />}
            <span>{showHints ? 'Hide' : 'Show'} Hints ({challenge.hints.length})</span>
          </button>
          
          <AnimatePresence>
            {showHints && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 space-y-2"
              >
                {challenge.hints.map((hint, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-3 rounded-lg border ${
                      usedHints.includes(index)
                        ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
                        : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-2">
                        <LightBulbIcon className="h-4 w-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <span className={`text-sm ${
                          usedHints.includes(index) 
                            ? 'text-yellow-800 dark:text-yellow-200' 
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          {usedHints.includes(index) ? hint : 'Click to reveal hint'}
                        </span>
                      </div>
                      {!usedHints.includes(index) && (
                        <button
                          onClick={() => revealHint(index)}
                          className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300"
                        >
                          Reveal
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Result Feedback */}
        <AnimatePresence>
          {isCorrect !== null && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`p-4 rounded-lg mb-4 ${
                isCorrect 
                  ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                  : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              }`}
            >
              <div className="flex items-center space-x-2 mb-2">
                {isCorrect ? (
                  <CheckCircleIcon className="h-5 w-5 text-green-500" />
                ) : (
                  <XCircleIcon className="h-5 w-5 text-red-500" />
                )}
                <span className={`font-medium ${
                  isCorrect 
                    ? 'text-green-800 dark:text-green-200'
                    : 'text-red-800 dark:text-red-200'
                }`}>
                  {isCorrect ? 'Correct!' : 'Incorrect'}
                </span>
              </div>
              <p className={`text-sm ${
                isCorrect 
                  ? 'text-green-700 dark:text-green-300'
                  : 'text-red-700 dark:text-red-300'
              }`}>
                {isCorrect 
                  ? `Great job! You found the correct answer: ${challenge.expectedAnswer}`
                  : `The correct answer is: ${challenge.expectedAnswer}. Try to understand the two-pointer movement pattern.`
                }
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Celebration Animation */}
        <AnimatePresence>
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
            >
              <div className="text-6xl">🎉</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePreviousChallenge}
          disabled={currentChallenge === 0}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeftIcon className="h-4 w-4 mr-1" />
          Previous
        </button>

        <button
          onClick={resetChallenge}
          className="flex items-center px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
        >
          <ArrowPathIcon className="h-4 w-4 mr-1" />
          Reset
        </button>

        <button
          onClick={handleNextChallenge}
          disabled={currentChallenge === challenges.length - 1}
          className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Next
          <ArrowRightIcon className="h-4 w-4 ml-1" />
        </button>
      </div>
    </div>
  );
}

export default EnhancedInteractiveLearning;
