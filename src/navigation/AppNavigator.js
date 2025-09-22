import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';

// Import screens using ES6 import syntax
import HomeScreen from '../screens/HomeScreen';
import ComponentGalleryScreen from '../screens/ComponentGalleryScreen';
import ES6FeaturesScreen from '../screens/ES6FeaturesScreen';
import DataManagementScreen from '../screens/DataManagementScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  // ES6 destructuring from context
  const { theme } = useAppContext();

  // ES6 object with tab configuration using destructuring and spread operator
  const tabScreens = [
    {
      name: 'Home',
      component: HomeScreen,
      options: {
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
        ),
        title: 'Home',
        headerShown: false
      }
    },
    {
      name: 'ComponentGallery',
      component: ComponentGalleryScreen,
      options: {
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? 'grid' : 'grid-outline'} size={size} color={color} />
        ),
        title: 'Components',
        headerShown: false
      }
    },
    {
      name: 'ES6Features',
      component: ES6FeaturesScreen,
      options: {
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? 'code-slash' : 'code-slash-outline'} size={size} color={color} />
        ),
        title: 'ES6 Features',
        headerShown: false
      }
    },
    {
      name: 'DataManagement',
      component: DataManagementScreen,
      options: {
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? 'server' : 'server-outline'} size={size} color={color} />
        ),
        title: 'Data',
        headerShown: false
      }
    },
    {
      name: 'Settings',
      component: SettingsScreen,
      options: {
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={focused ? 'settings' : 'settings-outline'} size={size} color={color} />
        ),
        title: 'Settings',
        headerShown: false
      }
    }
  ];

  // ES6 template literals and conditional styling based on theme
  const tabBarStyle = {
    backgroundColor: theme === 'dark' ? '#2D2D2D' : '#FFFFFF',
    borderTopColor: theme === 'dark' ? '#404040' : '#E0E0E0',
    borderTopWidth: 1,
    paddingBottom: 5,
    paddingTop: 5,
    height: 60
  };

  const tabBarOptions = {
    tabBarActiveTintColor: theme === 'dark' ? '#81C784' : '#007AFF',
    tabBarInactiveTintColor: theme === 'dark' ? '#888888' : '#8E8E93',
    tabBarStyle: tabBarStyle
  };

  // Simplified navigation theme to avoid potential conflicts
  const navigationTheme = {
    dark: theme === 'dark',
    colors: {
      primary: theme === 'dark' ? '#81C784' : '#007AFF',
      background: theme === 'dark' ? '#1A1A1A' : '#F8F9FA',
      card: theme === 'dark' ? '#2D2D2D' : '#FFFFFF',
      text: theme === 'dark' ? '#FFFFFF' : '#000000',
      border: theme === 'dark' ? '#404040' : '#E0E0E0',
      notification: theme === 'dark' ? '#FF6B6B' : '#FF3B30'
    }
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          ...tabBarOptions
        }}
      >
        {/* ES6 array map with destructuring */}
        {tabScreens.map(({ name, component, options }) => (
          <Tab.Screen
            key={name}
            name={name}
            component={component}
            options={options} // ES6 spread operator already applied in tabBarOptions
          />
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;