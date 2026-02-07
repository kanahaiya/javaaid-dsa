import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserPreferences } from '../../../shared/types';
import { useAuth } from './AuthContext';
import * as userApi from '../utils/api';

interface UserContextType {
  preferences: UserPreferences | null;
  updatePreferences: (preferences: Partial<UserPreferences>) => Promise<void>;
  updateProgress: (lessonId: string, completed: boolean, xpEarned?: number) => Promise<void>;
  refreshUserData: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { user, token } = useAuth();
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);

  useEffect(() => {
    if (user) {
      setPreferences(user.preferences);
    } else {
      setPreferences(null);
    }
  }, [user]);

  const updatePreferences = async (newPreferences: Partial<UserPreferences>) => {
    if (!token) throw new Error('Not authenticated');
    
    try {
      const updatedPreferences = await userApi.updatePreferences(newPreferences, token);
      setPreferences(updatedPreferences);
    } catch (error) {
      throw error;
    }
  };

  const updateProgress = async (lessonId: string, completed: boolean, xpEarned = 0) => {
    if (!token) throw new Error('Not authenticated');
    
    try {
      await userApi.updateProgress({
        lessonId,
        completed,
        xpEarned,
        timeSpent: 0 // This would be tracked in the lesson component
      }, token);
    } catch (error) {
      throw error;
    }
  };

  const refreshUserData = async () => {
    if (!token) return;
    
    try {
      const userData = await userApi.getCurrentUser(token);
      setPreferences(userData.preferences);
    } catch (error) {
      console.error('Failed to refresh user data:', error);
    }
  };

  return (
    <UserContext.Provider value={{
      preferences,
      updatePreferences,
      updateProgress,
      refreshUserData
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
