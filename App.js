import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider, useAppContext } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';

// ES6 arrow function component with hooks
const AppContent = () => {
  // ES6 destructuring from context
  const { theme } = useAppContext();
  
  return (
    <SafeAreaProvider>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

// Main App component using ES6 features
export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
