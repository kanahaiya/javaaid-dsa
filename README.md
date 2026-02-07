# JavaAid DSA - Interactive Coding Interview Prep Platform

A comprehensive web-based learning platform that teaches LeetCode-style coding interview patterns with solutions in Java, C, and Python.

## 🎯 Features

- **Multi-Language Support**: Parallel solutions in Java, C, and Python
- **Interactive Learning**: Visual explanations, dry-run simulations, and step-by-step execution
- **Gamification**: XP system, badges, streaks, and leaderboards
- **Adaptive Learning**: Personalized difficulty progression and recommendations
- **Rich Visualizations**: Algorithm animations, call stack visualization, and state tracking
- **Community Features**: Q&A, solution sharing, and peer learning
- **Accessibility**: Full keyboard navigation, screen reader support, and dyslexia-friendly design

## 🏗️ Architecture

```
javaaid-dsa/
├── client/          # React TypeScript frontend
├── server/          # Node.js Express backend
├── content/         # Lesson content and schemas
├── shared/          # Shared types and utilities
└── docs/           # Documentation and specs
```

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm run install-all
   ```

2. **Start development servers**:
   ```bash
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📚 Content Structure

Each lesson follows a comprehensive blueprint:
- Overview & Summary Card
- Definition & Intuition
- Visual Explanation with Interactive Dry-Run
- Multi-Language Solutions (Java/C/Python)
- Complexity Analysis & Tradeoffs
- Practice Problems & Challenges
- Interview Follow-ups & Common Mistakes

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Monaco Editor
- **Backend**: Node.js, Express, PostgreSQL, Redis
- **Code Execution**: Docker containers for secure multi-language execution
- **Visualization**: D3.js, React Flow, Custom animation engine
- **Authentication**: JWT with refresh tokens
- **Real-time**: WebSocket for collaborative features

## 📖 Development Guide

See `/docs/development.md` for detailed setup and contribution guidelines.

## 🎓 Learning Patterns Covered

- Two Pointers & Sliding Window
- Binary Search & Modified Binary Search
- Dynamic Programming (1D, 2D, Advanced)
- Graph Algorithms (BFS, DFS, Topological Sort)
- Tree Traversals & Tree DP
- Backtracking & Recursion
- Greedy Algorithms
- Union Find & Advanced Data Structures
- And many more...

## 📄 License

MIT License - see LICENSE file for details.

