import type { AuthState, User } from '@/types/api.ts'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import CryptoJS from 'crypto-js'

const SECRET_KEY = import.meta.env.SECRET_KEY || 'webby-movie-app-secret-key';

const encryptToken = (token: string): string => {
  return CryptoJS.AES.encrypt(token, SECRET_KEY).toString();
};

const decryptToken = (encryptedToken: string): string | null => {
  try {
    const bytes = CryptoJS.AES.decrypt(encryptedToken, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Failed to decrypt token:', error);
    return null;
  }
};

const saveTokenToStorage = (token: string): void => {
  const encryptedToken = encryptToken(token);
  localStorage.setItem('authToken', encryptedToken);
};

const getTokenFromStorage = (): string | null => {
  const encryptedToken = localStorage.getItem('authToken');
  if (!encryptedToken) return null;
  const decryptedToken = decryptToken(encryptedToken);
  return decryptedToken;
};

const removeTokenFromStorage = (): void => {
  localStorage.removeItem('authToken');
};

const parseJWT = (token: string): User | null => {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    
    const payload = JSON.parse(jsonPayload);
    return {
      id: payload.id?.toString() || '',
      email: payload.email || '',
      name: payload.name || '',
    };
  } catch (error) {
    console.error('Failed to parse JWT:', error);
    return null;
  }
};

const initialToken = getTokenFromStorage();
const initialUser = initialToken ? parseJWT(initialToken) : null;

const initialState: AuthState = {
  token: initialToken,
  user: initialUser,
  isAuthenticated: !!initialToken && !!initialUser,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ token: string }>) => {
      const { token } = action.payload;
      const user = parseJWT(token);
      
      state.token = token;
      state.user = user;
      state.isAuthenticated = !!user;
      
      saveTokenToStorage(token);
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      
      removeTokenFromStorage();
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;