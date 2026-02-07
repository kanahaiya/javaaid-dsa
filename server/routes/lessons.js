const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');

// Mock lesson data - In production, this would come from a database
const LESSONS_DIR = path.join(__dirname, '../../content/lessons');

/**
 * GET /api/lessons
 * Get all lessons with optional filtering
 */
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    
    // Read all lesson files
    const files = await fs.readdir(LESSONS_DIR);
    const lessons = [];
    
    for (const file of files) {
      if (file.endsWith('.json')) {
        const content = await fs.readFile(path.join(LESSONS_DIR, file), 'utf8');
        const lesson = JSON.parse(content);
        
        // Apply filters
        if (category && lesson.category !== category) continue;
        if (difficulty && lesson.difficulty !== difficulty) continue;
        if (search && !lesson.title.toLowerCase().includes(search.toLowerCase())) continue;
        
        // Return summary for list view
        lessons.push({
          id: lesson.id,
          title: lesson.title,
          category: lesson.category,
          difficulty: lesson.difficulty,
          estimatedTime: lesson.estimatedTime,
          overview: lesson.overview,
          xpReward: lesson.xpReward,
          tags: lesson.tags
        });
      }
    }
    
    res.json({
      success: true,
      data: lessons,
      total: lessons.length
    });
  } catch (error) {
    console.error('Error fetching lessons:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch lessons'
    });
  }
});

/**
 * GET /api/lessons/:id
 * Get a specific lesson by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const filePath = path.join(LESSONS_DIR, `${id}.json`);
    
    const content = await fs.readFile(filePath, 'utf8');
    const lesson = JSON.parse(content);
    
    res.json({
      success: true,
      data: lesson
    });
  } catch (error) {
    if (error.code === 'ENOENT') {
      res.status(404).json({
        success: false,
        error: 'Lesson not found'
      });
    } else {
      console.error('Error fetching lesson:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch lesson'
      });
    }
  }
});

/**
 * GET /api/lessons/categories
 * Get all available lesson categories
 */
router.get('/meta/categories', (req, res) => {
  const categories = [
    { id: 'two-pointers', name: 'Two Pointers', description: 'Efficient array traversal techniques' },
    { id: 'sliding-window', name: 'Sliding Window', description: 'Contiguous subarray problems' },
    { id: 'binary-search', name: 'Binary Search', description: 'Logarithmic search algorithms' },
    { id: 'dynamic-programming', name: 'Dynamic Programming', description: 'Optimization through memoization' },
    { id: 'graph-algorithms', name: 'Graph Algorithms', description: 'BFS, DFS, and graph traversal' },
    { id: 'tree-traversal', name: 'Tree Traversal', description: 'Binary tree and BST operations' },
    { id: 'backtracking', name: 'Backtracking', description: 'Recursive solution exploration' },
    { id: 'greedy', name: 'Greedy Algorithms', description: 'Locally optimal choices' },
    { id: 'union-find', name: 'Union Find', description: 'Disjoint set data structure' },
    { id: 'advanced-data-structures', name: 'Advanced Data Structures', description: 'Heaps, tries, and specialized structures' }
  ];
  
  res.json({
    success: true,
    data: categories
  });
});

module.exports = router;