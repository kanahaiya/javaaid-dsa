const express = require('express');
const router = express.Router();
const { authenticateToken } = require('./auth');

// Mock data
const mockDiscussions = [
  {
    id: '1',
    title: 'Best approach for Two Sum problem?',
    content: 'I\'m struggling with the Two Sum problem. What\'s the most efficient approach?',
    author: { id: '1', username: 'coder123', avatar: null },
    replies: [
      {
        id: '1',
        content: 'Hash map approach is O(n) time complexity!',
        author: { id: '2', username: 'algopro', avatar: null },
        votes: 5,
        createdAt: new Date()
      }
    ],
    votes: 3,
    tags: ['two-pointers', 'hash-map'],
    lessonId: 'two-pointers-intro',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

const mockSolutions = [
  {
    id: '1',
    problemId: 'two-sum-sorted',
    language: 'java',
    code: 'public int[] twoSum(int[] nums, int target) {\n    // Implementation here\n}',
    explanation: 'Using two pointers technique for sorted array',
    author: { id: '1', username: 'coder123', avatar: null },
    votes: 8,
    isVerified: true,
    performance: {
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      runtime: 1,
      memoryUsage: 40.5
    },
    createdAt: new Date()
  }
];

/**
 * GET /api/community/discussions
 * Get community discussions
 */
router.get('/discussions', (req, res) => {
  try {
    const { lessonId, problemId, tag, limit = 10, offset = 0 } = req.query;
    
    let filteredDiscussions = [...mockDiscussions];
    
    // Apply filters
    if (lessonId) {
      filteredDiscussions = filteredDiscussions.filter(d => d.lessonId === lessonId);
    }
    if (problemId) {
      filteredDiscussions = filteredDiscussions.filter(d => d.problemId === problemId);
    }
    if (tag) {
      filteredDiscussions = filteredDiscussions.filter(d => d.tags.includes(tag));
    }
    
    // Apply pagination
    const start = parseInt(offset);
    const end = start + parseInt(limit);
    const paginatedDiscussions = filteredDiscussions.slice(start, end);
    
    res.json({
      success: true,
      data: paginatedDiscussions,
      total: filteredDiscussions.length,
      hasNext: end < filteredDiscussions.length,
      hasPrev: start > 0
    });
  } catch (error) {
    console.error('Get discussions error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get discussions'
    });
  }
});

/**
 * POST /api/community/discussions
 * Create a new discussion
 */
router.post('/discussions', authenticateToken, (req, res) => {
  try {
    const { title, content, lessonId, problemId, tags = [] } = req.body;
    
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        error: 'Title and content are required'
      });
    }
    
    const newDiscussion = {
      id: Date.now().toString(),
      title,
      content,
      author: {
        id: req.user.userId,
        username: req.user.username,
        avatar: null
      },
      replies: [],
      votes: 0,
      tags,
      lessonId,
      problemId,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    mockDiscussions.push(newDiscussion);
    
    res.status(201).json({
      success: true,
      data: newDiscussion
    });
  } catch (error) {
    console.error('Create discussion error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create discussion'
    });
  }
});

/**
 * GET /api/community/solutions
 * Get shared solutions
 */
router.get('/solutions', (req, res) => {
  try {
    const { problemId, language, limit = 10, offset = 0 } = req.query;
    
    let filteredSolutions = [...mockSolutions];
    
    // Apply filters
    if (problemId) {
      filteredSolutions = filteredSolutions.filter(s => s.problemId === problemId);
    }
    if (language) {
      filteredSolutions = filteredSolutions.filter(s => s.language === language);
    }
    
    // Apply pagination
    const start = parseInt(offset);
    const end = start + parseInt(limit);
    const paginatedSolutions = filteredSolutions.slice(start, end);
    
    res.json({
      success: true,
      data: paginatedSolutions,
      total: filteredSolutions.length,
      hasNext: end < filteredSolutions.length,
      hasPrev: start > 0
    });
  } catch (error) {
    console.error('Get solutions error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to get solutions'
    });
  }
});

/**
 * POST /api/community/solutions
 * Share a solution
 */
router.post('/solutions', authenticateToken, (req, res) => {
  try {
    const { problemId, language, code, explanation } = req.body;
    
    if (!problemId || !language || !code) {
      return res.status(400).json({
        success: false,
        error: 'Problem ID, language, and code are required'
      });
    }
    
    const newSolution = {
      id: Date.now().toString(),
      problemId,
      language,
      code,
      explanation: explanation || '',
      author: {
        id: req.user.userId,
        username: req.user.username,
        avatar: null
      },
      votes: 0,
      isVerified: false,
      performance: {
        timeComplexity: 'O(?)',
        spaceComplexity: 'O(?)',
        runtime: null,
        memoryUsage: null
      },
      createdAt: new Date()
    };
    
    mockSolutions.push(newSolution);
    
    res.status(201).json({
      success: true,
      data: newSolution
    });
  } catch (error) {
    console.error('Share solution error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to share solution'
    });
  }
});

module.exports = router;