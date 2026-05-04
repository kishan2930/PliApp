import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isLoggedIn = true;
    },
    logout: state => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      AsyncStorage.removeItem('auth');
    },
  },
});

export const saveAuth = async (user: User, token: string) => {
  try {
    await AsyncStorage.setItem('auth', JSON.stringify({ user, token }));
  } catch (error) {
    console.log('Error saving auth:', error);
  }
};

export const getStoredAuth = async (): Promise<{
  user: User;
  token: string;
} | null> => {
  try {
    const data = await AsyncStorage.getItem('auth');
    if (data) {
      return JSON.parse(data);
    }
    return null;
  } catch (error) {
    console.log('Error reading auth:', error);
    return null;
  }
};

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
