import React, { useState, useEffect } from 'react';
import { PlayIcon, PauseIcon, ArrowRightIcon, ArrowLeftIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

interface Step {
  id: string;
  stepNumber: number;
  description: string;
  variables: Record<string, any>;
  highlights: string[];
  explanation: string;
}

interface InteractiveVisualizationProps {
  title: string;
  description: string;
  initialInput: {
    array: number[];
    k?: number;
    target?: number;
  };
  steps: Step[];
  canModifyInput?: boolean;
}

function InteractiveVisualization({
  title,
  description,
  initialInput,
  steps,
  canModifyInput = false
}: InteractiveVisualizationProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [array, setArray] = useState(initialInput.array);
  const [k, setK] = useState(initialInput.k || 3);
  const [target, setTarget] = useState(initialInput.target || 10);
  const [speed, setSpeed] = useState(1000); // milliseconds
  const [dynamicSteps, setDynamicSteps] = useState(steps);

  // Generate dynamic steps based on current array and target
  const generateTwoPointerSteps = (arr: number[], targetSum: number): Step[] => {
    const newSteps: Step[] = [];
    let left = 0;
    let right = arr.length - 1;
    let stepNumber = 1;
    let found = false;

    // Step 1: Initialize
    newSteps.push({
      id: `step${stepNumber}`,
      stepNumber,
      description: `Initialize pointers: left=0, right=${right}`,
      variables: {
        left,
        right,
        currentSum: arr[left] + arr[right],
        target: targetSum
      },
      highlights: [`array[${left}]`, `array[${right}]`],
      explanation: `Start with pointers at opposite ends. Left=${left} (value=${arr[left]}), Right=${right} (value=${arr[right]}), Sum=${arr[left] + arr[right]}`
    });
    stepNumber++;

    // Simulate the two-pointer algorithm
    while (left < right && !found) {
      const currentSum = arr[left] + arr[right];
      
      if (currentSum === targetSum) {
        newSteps.push({
          id: `step${stepNumber}`,
          stepNumber,
          description: `Found target sum ${targetSum}!`,
          variables: {
            left,
            right,
            currentSum,
            target: targetSum,
            found: true
          },
          highlights: [`array[${left}]`, `array[${right}]`],
          explanation: `Perfect! ${arr[left]} + ${arr[right]} = ${currentSum} equals our target of ${targetSum}. Answer: indices ${left} and ${right}`
        });
        found = true;
        break;
      } else if (currentSum > targetSum) {
        newSteps.push({
          id: `step${stepNumber}`,
          stepNumber,
          description: `Sum too high (${currentSum} > ${targetSum}), move right pointer left`,
          variables: {
            left,
            right,
            currentSum,
            target: targetSum
          },
          highlights: [`array[${left}]`, `array[${right}]`],
          explanation: `Current sum ${currentSum} is greater than target ${targetSum}. Move right pointer from ${right} to ${right - 1} to decrease sum.`
        });
        right--;
        stepNumber++;
      } else {
        newSteps.push({
          id: `step${stepNumber}`,
          stepNumber,
          description: `Sum too low (${currentSum} < ${targetSum}), move left pointer right`,
          variables: {
            left,
            right,
            currentSum,
            target: targetSum
          },
          highlights: [`array[${left}]`, `array[${right}]`],
          explanation: `Current sum ${currentSum} is less than target ${targetSum}. Move left pointer from ${left} to ${left + 1} to increase sum.`
        });
        left++;
        stepNumber++;
      }
    }

    // If no solution found
    if (!found && left >= right) {
      newSteps.push({
        id: `step${stepNumber}`,
        stepNumber,
        description: `No solution found`,
        variables: {
          left,
          right,
          currentSum: left < arr.length && right >= 0 ? arr[left] + arr[right] : 0,
          target: targetSum,
          found: false
        },
        highlights: [],
        explanation: `Pointers have crossed (left=${left}, right=${right}). No two numbers in this array sum to ${targetSum}.`
      });
    }

    return newSteps;
  };

  // Update steps when array or target changes
  useEffect(() => {
    if (canModifyInput && title.toLowerCase().includes('two') && title.toLowerCase().includes('sum')) {
      const newSteps = generateTwoPointerSteps(array, target);
      setDynamicSteps(newSteps);
      setCurrentStep(0);
      setIsPlaying(false);
    }
  }, [array, target, canModifyInput, title]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentStep < dynamicSteps.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, speed);
    } else if (currentStep >= dynamicSteps.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, dynamicSteps.length, speed]);

  const handlePlay = () => {
    if (currentStep >= dynamicSteps.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentStep < dynamicSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getCurrentStep = () => dynamicSteps[currentStep] || dynamicSteps[0];
  const step = getCurrentStep();

  const isHighlighted = (index: number) => {
    return step.highlights.includes(`array[${index}]`);
  };

  const getWindowIndices = () => {
    const vars = step.variables;
    if (vars.left !== undefined && vars.right !== undefined) {
      return { start: vars.left, end: vars.right };
    }
    if (vars.windowStart !== undefined && vars.windowEnd !== undefined) {
      return { start: vars.windowStart, end: vars.windowEnd };
    }
    return { start: 0, end: k - 1 };
  };

  const windowIndices = getWindowIndices();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          {description}
        </p>
      </div>

      {/* Input Controls */}
      {canModifyInput && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Customize Input
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Array (comma-separated)
              </label>
              <input
                type="text"
                value={array.join(', ')}
                onChange={(e) => {
                  const newArray = e.target.value.split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));
                  setArray(newArray);
                }}
                className="input-field"
                placeholder="2, 1, 5, 1, 3, 2"
              />
            </div>
            {initialInput.k !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Window Size (k)
                </label>
                <input
                  type="number"
                  value={k}
                  onChange={(e) => setK(parseInt(e.target.value))}
                  className="input-field"
                  min="1"
                  max={array.length}
                />
              </div>
            )}
            {initialInput.target !== undefined && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Sum
                </label>
                <input
                  type="number"
                  value={target}
                  onChange={(e) => setTarget(parseInt(e.target.value))}
                  className="input-field"
                  placeholder="Enter target sum"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Array Visualization */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {array.map((value, index) => {
            const isLeftPointer = step.variables.left === index;
            const isRightPointer = step.variables.right === index;
            const isHighlightedElement = isHighlighted(index);
            const isInWindow = index >= windowIndices.start && index <= windowIndices.end;
            
            let className = 'w-12 h-12 flex items-center justify-center rounded-lg border-2 font-mono font-bold ';
            
            if (isHighlightedElement || isLeftPointer || isRightPointer) {
              className += 'bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900 dark:border-blue-400 dark:text-blue-200';
            } else if (isInWindow && !isLeftPointer && !isRightPointer) {
              className += 'bg-green-100 border-green-500 text-green-800 dark:bg-green-900 dark:border-green-400 dark:text-green-200';
            } else {
              className += 'bg-gray-100 border-gray-300 text-gray-700 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300';
            }
            
            return (
              <div key={index} className={`relative ${className}`}>
                {value}
                {isLeftPointer && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    L
                  </div>
                )}
                {isRightPointer && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    R
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Array indices */}
        <div className="flex flex-wrap gap-2 justify-center">
          {array.map((_, index) => (
            <div key={index} className="w-12 text-center text-xs text-gray-500 dark:text-gray-400">
              {index}
            </div>
          ))}
        </div>
      </div>

      {/* Window Information */}
      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {Object.entries(step.variables).map(([key, value]) => (
            <div key={key}>
              <div className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </div>
              <div className="text-lg font-bold text-blue-900 dark:text-blue-200">
                {typeof value === 'string' ? value : JSON.stringify(value)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step Information */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="flex items-center mb-2">
          <span className="bg-primary-600 text-white text-sm font-medium px-3 py-1 rounded-full mr-3">
            Step {step.stepNumber}
          </span>
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {step.description}
          </span>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          {step.explanation}
        </p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleReset}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            title="Reset"
          >
            <ArrowPathIcon className="h-5 w-5" />
          </button>
          
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Previous"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          
          <button
            onClick={handlePlay}
            className="p-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <PauseIcon className="h-5 w-5" /> : <PlayIcon className="h-5 w-5" />}
          </button>
          
          <button
            onClick={handleNext}
            disabled={currentStep === dynamicSteps.length - 1}
            className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Next"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600 dark:text-gray-400">Speed:</label>
            <select
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
              className="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-800"
            >
              <option value={2000}>0.5x</option>
              <option value={1000}>1x</option>
              <option value={500}>2x</option>
              <option value={250}>4x</option>
            </select>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {currentStep + 1} / {dynamicSteps.length}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-blue-100 border-2 border-blue-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">Pointer Elements (L/R)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-green-100 border-2 border-green-500 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">Window/Range</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-100 border-2 border-gray-300 rounded"></div>
          <span className="text-gray-600 dark:text-gray-400">Other Elements</span>
        </div>
      </div>
    </div>
  );
}

export default InteractiveVisualization;
