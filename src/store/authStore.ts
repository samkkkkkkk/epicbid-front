import { create } from 'zustand';

interface UserProfile {
  id: number;
  email: string;
  pointBalance: number;
  role?: string;
}

interface AuthState {
  token: string | null;
  user: UserProfile | null;
  setToken: (token: string | null) => void;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
}

// JWT 토큰 디코딩 헬퍼 함수
const parseJwt = (token: string) => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window.atob(base64).split('').map(function(c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join('')
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
};

export const useAuthStore = create<AuthState>((set) => ({
  token: localStorage.getItem('accessToken'),
  user: null,
  setToken: (token) => {
    if (token) {
      localStorage.setItem('accessToken', token);
    } else {
      localStorage.removeItem('accessToken');
    }
    set((state) => {
      let role = state.user?.role;
      if (token) {
        const payload = parseJwt(token);
        // Spring Security 기본값 auth 또는 role 속성 확인
        role = payload?.role || payload?.auth || payload?.roles;
        console.log('Decoded JWT payload in setToken:', payload);
      }
      return { 
        token, 
        user: state.user ? { ...state.user, role } : null 
      };
    });
  },
  setUser: (user) => {
    set((state) => {
      const currentToken = state.token;
      let role = undefined;
      if (currentToken) {
        const payload = parseJwt(currentToken);
        role = payload?.role || payload?.auth || payload?.roles;
        console.log('Decoded JWT payload in setUser:', payload);
      }
      return { user: user ? { ...user, role } : null };
    });
  },
  logout: () => {
    localStorage.removeItem('accessToken');
    set({ token: null, user: null });
  },
}));
