const express = require('express');
const router = express.Router();

/**
 * GET /api/gamification/badges
 * Get all available badges
 */
router.get('/badges', (req, res) => {
  const badges = [
    {
      id: 'first-lesson',
      name: 'Getting Started',
      description: 'Complete your first lesson',
      icon: '🎯'
    }
  ];
  
  res.json({
    success: true,
    data: badges
  });
});

/**
 * GET /api/gamification/leaderboard
 * Get leaderboard data
 */
router.get('/leaderboard', (req, res) => {
  const mockLeaderboard = [
    { rank: 1, username: 'CodeMaster', xp: 15420, level: 16 },
    { rank: 2, username: 'AlgoNinja', xp: 12890, level: 13 }
  ];
  
  res.json({
    success: true,
    data: {
      entries: mockLeaderboard,
      updatedAt: new Date()
    }
  });
});

module.exports = router;