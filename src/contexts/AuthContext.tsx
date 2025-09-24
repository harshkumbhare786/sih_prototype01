import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin' | 'moderator';
  avatar?: string;
  trustScore: number;
  badges: string[];
  points: number;
  activeHazards?: number;
  reportsVerified?: number;
  communityRank?: number;
  joinedDate?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: () => Promise<boolean>;
  logout: () => void;
  signup: (email: string, password: string, name: string) => Promise<boolean>;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users with credentials
const DEMO_USERS: Record<string, User & { password: string }> = {
  'user@demo.com': {
    id: '1',
    email: 'user@demo.com',
    password: 'user123',
    name: 'Demo User',
    role: 'user',
    trustScore: 85,
    badges: ['Ocean Explorer', 'First Reporter'],
    points: 1250,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    activeHazards: 3,
    reportsVerified: 12,
    communityRank: 15,
    joinedDate: '2024-01-15'
  },
  'admin@demo.com': {
    id: '2',
    email: 'admin@demo.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin',
    trustScore: 98,
    badges: ['Ocean Guardian', 'Verified Expert', 'Community Leader'],
    points: 5000,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    activeHazards: 0,
    reportsVerified: 156,
    communityRank: 1,
    joinedDate: '2023-06-01'
  },
  'moderator@demo.com': {
    id: '3',
    email: 'moderator@demo.com',
    password: 'mod123',
    name: 'Moderator User',
    role: 'moderator',
    trustScore: 92,
    badges: ['Ocean Protector', 'Trusted Moderator'],
    points: 3200,
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=moderator',
    activeHazards: 5,
    reportsVerified: 78,
    communityRank: 3,
    joinedDate: '2023-09-12'
  }
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('auth_user');
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        localStorage.removeItem('auth_user');
      }
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const demoUser = DEMO_USERS[email.toLowerCase()];
    
    if (demoUser && demoUser.password === password) {
      const { password: _, ...userWithoutPassword } = demoUser;
      setUser(userWithoutPassword);
      localStorage.setItem('auth_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    
    return false;
  };

  const loginWithGoogle = async (): Promise<boolean> => {
    // Simulate Google OAuth - automatically log in as demo user
    const googleUser = {
      id: 'google_1',
      email: 'google.user@demo.com',
      name: 'Google Demo User',
      role: 'user' as const,
      trustScore: 75,
      badges: ['New Explorer'],
      points: 500,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=google'
    };
    
    setUser(googleUser);
    localStorage.setItem('auth_user', JSON.stringify(googleUser));
    return true;
  };

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    // Simulate signup - create new user
    const newUser = {
      id: `user_${Date.now()}`,
      email,
      name,
      role: 'user' as const,
      trustScore: 50,
      badges: [],
      points: 0,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    
    setUser(newUser);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  const value = {
    user,
    login,
    loginWithGoogle,
    logout,
    signup,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};