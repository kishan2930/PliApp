import React, { useEffect, useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useDispatch } from 'react-redux';
import { RootStackParamList } from '../types';
import { setCredentials, getStoredAuth } from '../store/authSlice';
import LoginScreen from '../screens/LoginScreen';
import HomeTabs from './HomeTabs';
import SplashScreen from '../screens/SplashScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MIN_SPLASH_DURATION = 2000;

const AppNavigator = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const checkAuth = useCallback(async () => {
    const startTime = Date.now();
    const stored = await getStoredAuth();
    if (stored) {
      dispatch(setCredentials({ user: stored.user, token: stored.token }));
      setIsLoggedIn(true);
    }
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, MIN_SPLASH_DURATION - elapsed);
    setTimeout(() => setLoading(false), remaining);
  }, [dispatch]);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isLoggedIn ? 'Home' : 'Login'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
