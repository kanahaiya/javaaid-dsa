import axios from 'axios';
import { User, Lesson, ApiResponse, UserPreferences } from '../../../shared/types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const login = async (email: string, password: string) => {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', {
    email,
    password,
  });
  return response.data.data!;
};

export const register = async (username: string, email: string, password: string) => {
  const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', {
    username,
    email,
    password,
  });
  return response.data.data!;
};

export const getCurrentUser = async (token: string) => {
  const response = await api.get<ApiResponse<User>>('/auth/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const refreshToken = async (token: string) => {
  const response = await api.post<ApiResponse<{ token: string }>>('/auth/refresh', {}, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

// Lessons API
export const getLessons = async (filters?: {
  category?: string;
  difficulty?: string;
  search?: string;
}) => {
  const params = new URLSearchParams();
  if (filters?.category) params.append('category', filters.category);
  if (filters?.difficulty) params.append('difficulty', filters.difficulty);
  if (filters?.search) params.append('search', filters.search);
  
  const response = await api.get<ApiResponse<Lesson[]>>(`/lessons?${params}`);
  return response.data.data!;
};

export const getLesson = async (id: string) => {
  const response = await api.get<ApiResponse<Lesson>>(`/lessons/${id}`);
  return response.data.data!;
};

export const getLessonCategories = async () => {
  const response = await api.get<ApiResponse<any[]>>('/lessons/meta/categories');
  return response.data.data!;
};

export const getRelatedLessons = async (lessonId: string) => {
  const response = await api.get<ApiResponse<Lesson[]>>(`/lessons/${lessonId}/related`);
  return response.data.data!;
};

// Code Execution API
export const executeCode = async (payload: {
  language: string;
  code: string;
  input?: string;
  testCases?: any[];
}) => {
  const response = await api.post<ApiResponse<any>>('/execute/run', payload);
  return response.data.data!;
};

export const validateCode = async (language: string, code: string) => {
  const response = await api.post<ApiResponse<any>>('/execute/validate', {
    language,
    code,
  });
  return response.data.data!;
};

export const getSupportedLanguages = async () => {
  const response = await api.get<ApiResponse<any[]>>('/execute/languages');
  return response.data.data!;
};

// User API
export const updatePreferences = async (preferences: Partial<UserPreferences>, token: string) => {
  const response = await api.put<ApiResponse<UserPreferences>>('/users/preferences', preferences, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const updateProgress = async (progress: {
  lessonId: string;
  completed: boolean;
  xpEarned?: number;
  timeSpent?: number;
}, token: string) => {
  const response = await api.post<ApiResponse<any>>('/users/progress', progress, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const getUserStats = async (token: string) => {
  const response = await api.get<ApiResponse<any>>('/users/stats', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

// Gamification API
export const getBadges = async () => {
  const response = await api.get<ApiResponse<any[]>>('/gamification/badges');
  return response.data.data!;
};

export const getUserBadges = async (token: string) => {
  const response = await api.get<ApiResponse<any[]>>('/gamification/badges/user', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const checkBadges = async (userStats: any, token: string) => {
  const response = await api.post<ApiResponse<any>>('/gamification/badges/check', 
    { userStats }, 
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data!;
};

export const getLeaderboard = async (type = 'global', limit = 10) => {
  const response = await api.get<ApiResponse<any>>(`/gamification/leaderboard?type=${type}&limit=${limit}`);
  return response.data.data!;
};

// Community API
export const getDiscussions = async (filters?: {
  lessonId?: string;
  problemId?: string;
  tag?: string;
  limit?: number;
  offset?: number;
}) => {
  const params = new URLSearchParams();
  if (filters?.lessonId) params.append('lessonId', filters.lessonId);
  if (filters?.problemId) params.append('problemId', filters.problemId);
  if (filters?.tag) params.append('tag', filters.tag);
  if (filters?.limit) params.append('limit', filters.limit.toString());
  if (filters?.offset) params.append('offset', filters.offset.toString());
  
  const response = await api.get<ApiResponse<any[]>>(`/community/discussions?${params}`);
  return response.data;
};

export const createDiscussion = async (discussion: {
  title: string;
  content: string;
  lessonId?: string;
  problemId?: string;
  tags?: string[];
}, token: string) => {
  const response = await api.post<ApiResponse<any>>('/community/discussions', discussion, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const getSharedSolutions = async (filters?: {
  problemId?: string;
  language?: string;
  limit?: number;
  offset?: number;
}) => {
  const params = new URLSearchParams();
  if (filters?.problemId) params.append('problemId', filters.problemId);
  if (filters?.language) params.append('language', filters.language);
  if (filters?.limit) params.append('limit', filters.limit.toString());
  if (filters?.offset) params.append('offset', filters.offset.toString());
  
  const response = await api.get<ApiResponse<any[]>>(`/community/solutions?${params}`);
  return response.data;
};

// Analytics API
export const getUserAnalytics = async (token: string) => {
  const response = await api.get<ApiResponse<any>>('/analytics/user', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

export const trackEvent = async (event: {
  event: string;
  lessonId?: string;
  problemId?: string;
  language?: string;
  timeSpent?: number;
  success?: boolean;
  attempts?: number;
  metadata?: any;
}, token: string) => {
  const response = await api.post<ApiResponse<any>>('/analytics/track', event, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export const getLearningInsights = async (token: string) => {
  const response = await api.get<ApiResponse<any>>('/analytics/insights', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data!;
};

// Error handling utility
export const handleApiError = (error: any) => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};