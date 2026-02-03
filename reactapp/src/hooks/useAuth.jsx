import { create } from 'zustand';
import { authAPI } from '../api/endpoints';
import { setAccessToken } from '../api/axiosClient';

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  
  login: async (credentials) => {
    const { data } = await authAPI.login(credentials);
    setAccessToken(data.accessToken);
    set({ user: data.user, isAuthenticated: true });
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },
  
  logout: async () => {
    try {
      await authAPI.logout();
    } finally {
      setAccessToken(null);
      set({ user: null, isAuthenticated: false });
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
    }
  },
  
  register: async (userData) => {
    const { data } = await authAPI.register(userData);
    return data;
  },
  
  checkAuth: async () => {
    try {
      const storedUser = localStorage.getItem('user');
      const storedToken = localStorage.getItem('accessToken');
      if (storedUser && storedToken) {
        setAccessToken(storedToken);
        set({ user: JSON.parse(storedUser), isAuthenticated: true });
        return true;
      }
      return false;
    } catch {
      set({ user: null, isAuthenticated: false });
      localStorage.removeItem('user');
      localStorage.removeItem('accessToken');
      return false;
    }
  },
  
  hasRole: (roles) => {
    const { user } = get();
    if (!user) return false;
    return Array.isArray(roles) ? roles.includes(user.role) : user.role === roles;
  }
}));

export const useAuth = () => useAuthStore();