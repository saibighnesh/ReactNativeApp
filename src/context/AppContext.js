import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Initial state using ES6 object destructuring and spread operator
const initialState = {
  theme: 'light',
  user: null,
  posts: [],
  isLoading: false,
  error: null,
  settings: {
    notifications: true,
    language: 'en',
    ...{} // Demonstrating spread operator
  }
};

// Action types using ES6 template literals
const ActionTypes = {
  SET_THEME: 'SET_THEME',
  SET_USER: 'SET_USER',
  SET_POSTS: 'SET_POSTS',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  RESET_STATE: 'RESET_STATE'
};

// Reducer function demonstrating ES6 destructuring and spread operator
const appReducer = (state, action) => {
  const { type, payload } = action; // ES6 destructuring
  
  switch (type) {
    case ActionTypes.SET_THEME:
      return {
        ...state, // ES6 spread operator
        theme: payload
      };
    
    case ActionTypes.SET_USER:
      return {
        ...state,
        user: payload
      };
    
    case ActionTypes.SET_POSTS:
      return {
        ...state,
        posts: [...payload] // ES6 spread for array
      };
    
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: payload
      };
    
    case ActionTypes.SET_ERROR:
      return {
        ...state,
        error: payload,
        isLoading: false
      };
    
    case ActionTypes.UPDATE_SETTINGS:
      return {
        ...state,
        settings: {
          ...state.settings, // ES6 nested spread
          ...payload
        }
      };
    
    case ActionTypes.RESET_STATE:
      return { ...initialState };
    
    default:
      return state;
  }
};

// Create context
const AppContext = createContext();

// Custom hook to use context with error handling
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

// Context Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ES6 async/await for loading settings from AsyncStorage
  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('appSettings');
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        dispatch({
          type: ActionTypes.UPDATE_SETTINGS,
          payload: parsedSettings
        });
        
        // Set theme from saved settings
        if (parsedSettings.theme) {
          dispatch({
            type: ActionTypes.SET_THEME,
            payload: parsedSettings.theme
          });
        }
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  // ES6 async/await for saving settings
  const saveSettings = async (newSettings) => {
    try {
      const updatedSettings = {
        ...state.settings,
        ...newSettings
      };
      
      await AsyncStorage.setItem('appSettings', JSON.stringify(updatedSettings));
      dispatch({
        type: ActionTypes.UPDATE_SETTINGS,
        payload: newSettings
      });
    } catch (error) {
      console.error('Error saving settings:', error);
      dispatch({
        type: ActionTypes.SET_ERROR,
        payload: 'Failed to save settings'
      });
    }
  };

  // Action creators using ES6 arrow functions and destructuring
  const actions = {
    setTheme: (theme) => {
      dispatch({ type: ActionTypes.SET_THEME, payload: theme });
      saveSettings({ theme }); // Save theme to AsyncStorage
    },
    
    setUser: (user) => dispatch({ type: ActionTypes.SET_USER, payload: user }),
    
    setPosts: (posts) => dispatch({ type: ActionTypes.SET_POSTS, payload: posts }),
    
    setLoading: (isLoading) => dispatch({ type: ActionTypes.SET_LOADING, payload: isLoading }),
    
    setError: (error) => dispatch({ type: ActionTypes.SET_ERROR, payload: error }),
    
    updateSettings: (settings) => saveSettings(settings),
    
    resetState: () => dispatch({ type: ActionTypes.RESET_STATE })
  };

  // Load settings on component mount
  useEffect(() => {
    loadSettings();
  }, []);

  // Context value using ES6 spread operator
  const contextValue = {
    ...state,
    ...actions
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContext;