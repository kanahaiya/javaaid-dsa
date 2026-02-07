import React, { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, ArrowPathIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface Flashcard {
  question: string;
  answer: string;
}

interface MultipleChoiceQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface FlashcardQuizProps {
  flashcards: Flashcard[];
  multipleChoice: MultipleChoiceQuestion[];
}

function FlashcardQuiz({ flashcards, multipleChoice }: FlashcardQuizProps) {
  const [currentFlashcard, setCurrentFlashcard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [showMcqResults, setShowMcqResults] = useState(false);

  const handleNextFlashcard = () => {
    if (currentFlashcard < flashcards.length - 1) {
      setCurrentFlashcard(currentFlashcard + 1);
      setShowAnswer(false);
    }
  };

  const handlePreviousFlashcard = () => {
    if (currentFlashcard > 0) {
      setCurrentFlashcard(currentFlashcard - 1);
      setShowAnswer(false);
    }
  };

  const handleMcqAnswer = (questionIndex: number, answerIndex: number) => {
    setMcqAnswers(prev => ({
      ...prev,
      [questionIndex]: answerIndex
    }));
  };

  const checkMcqAnswers = () => {
    setShowMcqResults(true);
  };

  const resetMcq = () => {
    setMcqAnswers({});
    setShowMcqResults(false);
  };

  const getMcqScore = () => {
    const correct = multipleChoice.filter((q, idx) => mcqAnswers[idx] === q.correct).length;
    return { correct, total: multipleChoice.length };
  };

  return (
    <div className="space-y-8">
      {/* Flashcards Section */}
      {flashcards.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Flashcards
            </h3>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {currentFlashcard + 1} / {flashcards.length}
            </div>
          </div>

          <div className="relative">
            {/* Flashcard */}
            <div 
              className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-xl p-8 min-h-[200px] flex flex-col justify-center cursor-pointer transition-all duration-300 hover:shadow-lg"
              onClick={() => setShowAnswer(!showAnswer)}
            >
              <div className="text-center">
                {!showAnswer ? (
                  <div>
                    <div className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-4 uppercase tracking-wide">
                      Question
                    </div>
                    <p className="text-lg text-gray-900 dark:text-gray-100 leading-relaxed">
                      {flashcards[currentFlashcard].question}
                    </p>
                    <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                      Click to reveal answer
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-sm font-medium text-green-600 dark:text-green-400 mb-4 uppercase tracking-wide">
                      Answer
                    </div>
                    <p className="text-lg text-gray-900 dark:text-gray-100 leading-relaxed">
                      {flashcards[currentFlashcard].answer}
                    </p>
                    <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                      Click to see question again
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={handlePreviousFlashcard}
                disabled={currentFlashcard === 0}
                className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeftIcon className="h-4 w-4 mr-1" />
                Previous
              </button>

              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="flex items-center px-4 py-2 text-sm font-medium text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
              >
                <ArrowPathIcon className="h-4 w-4 mr-1" />
                {showAnswer ? 'Show Question' : 'Show Answer'}
              </button>

              <button
                onClick={handleNextFlashcard}
                disabled={currentFlashcard === flashcards.length - 1}
                className="flex items-center px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ChevronRightIcon className="h-4 w-4 ml-1" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentFlashcard + 1) / flashcards.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Multiple Choice Section */}
      {multipleChoice.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Multiple Choice Quiz
            </h3>
            {showMcqResults && (
              <div className="text-sm font-medium">
                Score: {getMcqScore().correct} / {getMcqScore().total}
              </div>
            )}
          </div>

          <div className="space-y-6">
            {multipleChoice.map((question, questionIndex) => (
              <div key={questionIndex} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-3">
                    {questionIndex + 1}. {question.question}
                  </h4>
                  
                  <div className="space-y-2">
                    {question.options.map((option, optionIndex) => {
                      const isSelected = mcqAnswers[questionIndex] === optionIndex;
                      const isCorrect = optionIndex === question.correct;
                      const showResult = showMcqResults;
                      
                      let buttonClass = "w-full text-left p-3 rounded-lg border transition-colors ";
                      
                      if (showResult) {
                        if (isCorrect) {
                          buttonClass += "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200";
                        } else if (isSelected && !isCorrect) {
                          buttonClass += "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200";
                        } else {
                          buttonClass += "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-400";
                        }
                      } else {
                        if (isSelected) {
                          buttonClass += "bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800 text-primary-800 dark:text-primary-200";
                        } else {
                          buttonClass += "bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600";
                        }
                      }

                      return (
                        <button
                          key={optionIndex}
                          onClick={() => !showMcqResults && handleMcqAnswer(questionIndex, optionIndex)}
                          disabled={showMcqResults}
                          className={buttonClass}
                        >
                          <div className="flex items-center">
                            <span className="mr-3 font-medium">
                              {String.fromCharCode(65 + optionIndex)}.
                            </span>
                            <span>{option}</span>
                            {showResult && isCorrect && (
                              <CheckCircleIcon className="h-5 w-5 text-green-500 ml-auto" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Show explanation after answering */}
                {showMcqResults && (
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-sm">
                      <span className="font-medium text-blue-800 dark:text-blue-200">Explanation: </span>
                      <span className="text-blue-700 dark:text-blue-300">{question.explanation}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quiz Controls */}
          <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {Object.keys(mcqAnswers).length} / {multipleChoice.length} questions answered
            </div>
            
            <div className="flex space-x-3">
              {showMcqResults ? (
                <button
                  onClick={resetMcq}
                  className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  Reset Quiz
                </button>
              ) : (
                <button
                  onClick={checkMcqAnswers}
                  disabled={Object.keys(mcqAnswers).length !== multipleChoice.length}
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Check Answers
                </button>
              )}
            </div>
          </div>

          {/* Results Summary */}
          {showMcqResults && (
            <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {getMcqScore().correct} / {getMcqScore().total}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {Math.round((getMcqScore().correct / getMcqScore().total) * 100)}% correct
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                  <div 
                    className="bg-primary-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${(getMcqScore().correct / getMcqScore().total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default FlashcardQuiz;



