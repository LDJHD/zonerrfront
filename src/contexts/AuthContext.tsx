import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import api from '../services/api';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  country?: string;
  role: 'CLIENT' | 'BUSINESS' | 'ADMIN';
  avatar?: string;
  latitude?: number;
  longitude?: number;
  locationName?: string;
  isOnline?: boolean;
  business?: {
    id: number;
    name: string;
    description?: string;
    category: string;
    latitude?: number;
    longitude?: number;
    locationName?: string;
    logo?: string;
    coverImage?: string;
    rating: number;
    reviewCount: number;
  };
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
  refreshProfile: () => Promise<void>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  whatsapp?: string;
  country?: string;
  password: string;
  role?: 'CLIENT' | 'BUSINESS';
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async () => {
    try {
      const token = localStorage.getItem('zonerr_token');
      if (!token) {
        setLoading(false);
        return;
      }
      const { data } = await api.get('/auth/profile');
      setUser(data.user);
    } catch {
      localStorage.removeItem('zonerr_token');
      localStorage.removeItem('zonerr_user');
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('zonerr_token');
    const savedUser = localStorage.getItem('zonerr_user');
    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch { /* ignore */ }
      refreshProfile();
    } else {
      setLoading(false);
    }
  }, [refreshProfile]);

  const login = async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('zonerr_token', data.token);
    localStorage.setItem('zonerr_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const register = async (registerData: RegisterData) => {
    const { data } = await api.post('/auth/register', registerData);
    localStorage.setItem('zonerr_token', data.token);
    localStorage.setItem('zonerr_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch { /* ignore */ }
    localStorage.removeItem('zonerr_token');
    localStorage.removeItem('zonerr_user');
    setUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...data };
      localStorage.setItem('zonerr_user', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
