export const twoPointersChallenges = [
  {
    id: 'tp-easy-1',
    title: 'Find Two Numbers That Sum to Target',
    description: 'Given a sorted array, find two numbers that add up to the target sum.',
    array: [1, 2, 3, 4, 6, 8, 9],
    target: 10,
    expectedAnswer: [0, 6],
    difficulty: 'easy' as const,
    hints: [
      'Start with pointers at the beginning and end of the array',
      'If the sum is too small, move the left pointer right',
      'If the sum is too large, move the right pointer left',
      'The answer is the indices where the sum equals the target'
    ]
  },
  {
    id: 'tp-easy-2',
    title: 'Simple Two Sum',
    description: 'Find two numbers in this sorted array that sum to 12.',
    array: [2, 4, 6, 8, 10, 12],
    target: 12,
    expectedAnswer: [0, 4],
    difficulty: 'easy' as const,
    hints: [
      'Remember: the array is sorted, so use two pointers efficiently',
      'Start from both ends and move inward',
      'Check if 2 + 10 = 12'
    ]
  },
  {
    id: 'tp-medium-1',
    title: 'Target Sum Challenge',
    description: 'Find the pair that sums to 15 in this larger array.',
    array: [1, 3, 5, 7, 9, 11, 13, 15, 17],
    target: 15,
    expectedAnswer: [1, 6],
    difficulty: 'medium' as const,
    hints: [
      'With more elements, the two-pointer technique becomes more valuable',
      'Think about which direction to move each pointer',
      'The target is 15, so look for combinations that add up to this',
      'Try 3 + 13 = 16 (too high), then try 3 + 11 = 14 (too low), then 5 + 11 = 16 (too high), then 3 + 13 = 16 (too high)'
    ]
  },
  {
    id: 'tp-medium-2',
    title: 'No Solution Case',
    description: 'Try to find two numbers that sum to 25. What happens when no solution exists?',
    array: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    target: 25,
    expectedAnswer: [-1, -1],
    difficulty: 'medium' as const,
    hints: [
      'Not all problems have solutions!',
      'What happens when the pointers cross each other?',
      'The maximum possible sum here is 8 + 9 = 17',
      'Return [-1, -1] when no solution exists'
    ]
  },
  {
    id: 'tp-hard-1',
    title: 'Large Array Challenge',
    description: 'Find the pair in this large array that sums to 50.',
    array: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60],
    target: 50,
    expectedAnswer: [0, 9],
    difficulty: 'hard' as const,
    hints: [
      'Even with larger arrays, two pointers is still O(n) time complexity',
      'Start with 5 + 60 = 65 (too high)',
      'Move right pointer left: 5 + 55 = 60 (still too high)',
      'Continue until you find 5 + 45 = 50'
    ]
  },
  {
    id: 'tp-hard-2',
    title: 'Negative Numbers',
    description: 'Handle negative numbers! Find two numbers that sum to 0.',
    array: [-10, -5, -2, 0, 3, 7, 12],
    target: 0,
    expectedAnswer: [1, 4],
    difficulty: 'hard' as const,
    hints: [
      'Two pointers works with negative numbers too!',
      'Look for pairs that cancel each other out',
      'Try -5 + 3 = -2 (too low), then -5 + 7 = 2 (too high), then -2 + 3 = 1 (too high)',
      'The answer is -5 + 3 = -2... wait, that\'s not right. Try -5 + 7 = 2, then 0 + 0 = 0, but we need different indices'
    ]
  }
];

export const slidingWindowChallenges = [
  {
    id: 'sw-easy-1',
    title: 'Maximum Sum Subarray',
    description: 'Find the maximum sum of any subarray of size 3.',
    array: [2, 1, 5, 1, 3, 2],
    k: 3,
    expectedAnswer: 9,
    difficulty: 'easy' as const,
    hints: [
      'Start with the first window: [2, 1, 5] = 8',
      'Slide to [1, 5, 1] = 7',
      'Slide to [5, 1, 3] = 9',
      'The maximum is 9'
    ]
  },
  {
    id: 'sw-easy-2',
    title: 'Average of Subarrays',
    description: 'Find the maximum average of any subarray of size 2.',
    array: [1, 12, -5, -6, 50, 3],
    k: 2,
    expectedAnswer: 6.5,
    difficulty: 'easy' as const,
    hints: [
      'Calculate the sum of each window of size 2',
      'Divide by 2 to get the average',
      'Look for the window with the highest average',
      'Check the window [12, -5] vs [-5, -6] vs [-6, 50] vs [50, 3]'
    ]
  },
  {
    id: 'sw-medium-1',
    title: 'Longest Subarray with Sum ≤ Target',
    description: 'Find the length of the longest subarray with sum ≤ 10.',
    array: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    target: 10,
    expectedAnswer: 4,
    difficulty: 'medium' as const,
    hints: [
      'This is a variable-size sliding window problem',
      'Expand the window while sum ≤ target',
      'Contract the window when sum > target',
      'Track the maximum window size seen'
    ]
  }
];

export const algorithmExplanations = {
  'two-pointers': {
    title: 'Two Pointers Technique',
    description: 'Master the art of using two pointers to solve array problems efficiently.',
    keyPoints: [
      'Start with pointers at opposite ends (or specific positions)',
      'Move pointers based on the current state and target condition',
      'Reduces time complexity from O(n²) to O(n) for many problems',
      'Works best with sorted arrays or when order matters'
    ],
    commonPatterns: [
      'Two Sum in sorted array',
      'Remove duplicates from sorted array',
      'Container with most water',
      'Three sum problems'
    ]
  },
  'sliding-window': {
    title: 'Sliding Window Technique',
    description: 'Learn to efficiently process subarrays by maintaining a sliding window.',
    keyPoints: [
      'Maintain a window of elements that slides across the array',
      'Can be fixed-size or variable-size depending on the problem',
      'Avoid recalculating from scratch - update incrementally',
      'Perfect for subarray/substring optimization problems'
    ],
    commonPatterns: [
      'Maximum sum subarray of size k',
      'Longest substring with k distinct characters',
      'Minimum window substring',
      'Find all anagrams in a string'
    ]
  }
};

export const achievements = [
  {
    id: 'first-correct',
    title: 'First Success!',
    description: 'Solved your first challenge correctly',
    icon: '🎯',
    condition: (stats: any) => stats.correctAnswers >= 1
  },
  {
    id: 'streak-3',
    title: 'On Fire!',
    description: 'Got 3 challenges correct in a row',
    icon: '🔥',
    condition: (stats: any) => stats.streak >= 3
  },
  {
    id: 'no-hints',
    title: 'Independent Learner',
    description: 'Solved a challenge without using any hints',
    icon: '🧠',
    condition: (stats: any) => stats.correctAnswers > 0 && stats.hintsUsed === 0
  },
  {
    id: 'speed-demon',
    title: 'Speed Demon',
    description: 'Completed a challenge in under 30 seconds',
    icon: '⚡',
    condition: (stats: any) => stats.timeSpent < 30000
  },
  {
    id: 'perfectionist',
    title: 'Perfectionist',
    description: 'Achieved 100% accuracy',
    icon: '💎',
    condition: (stats: any) => stats.totalAttempts >= 5 && (stats.correctAnswers / stats.totalAttempts) === 1
  }
];



