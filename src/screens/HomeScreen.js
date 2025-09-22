import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { stringMethods } from '../utils/es6Utils';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  // ES6 destructuring from context
  const { theme, user, setUser } = useAppContext();
  
  // ES6 destructuring with default values
  const [appStats, setAppStats] = useState({
    totalScreens: 5,
    componentsCount: 12,
    es6Features: 7,
    ...{} // Spread operator demonstration
  });

  // ES6 destructuring in function parameters and template literals
  const createWelcomeMessage = ({ name = 'Developer', timeOfDay = 'day' }) => {
    return stringMethods.createGreeting(name, timeOfDay);
  };

  // ES6 array destructuring and spread operator
  const navigationItems = [
    { id: 'components', title: 'Component Gallery', icon: 'grid-outline', color: '#007AFF' },
    { id: 'es6', title: 'ES6 Features', icon: 'code-slash-outline', color: '#FF6B6B' },
    { id: 'data', title: 'Data Management', icon: 'server-outline', color: '#4ECDC4' },
    { id: 'settings', title: 'Settings', icon: 'settings-outline', color: '#95A5A6' }
  ];

  // ES6 destructuring in map function
  const renderNavigationCard = ({ id, title, icon, color }) => (
    <TouchableOpacity
      key={id}
      style={[styles.navCard, { borderLeftColor: color }]}
      onPress={() => handleNavigation(id)}
      activeOpacity={0.7}
    >
      <View style={styles.cardContent}>
        <Ionicons name={icon} size={32} color={color} />
        <Text style={[styles.cardTitle, { color: theme === 'dark' ? '#FFFFFF' : '#333333' }]}>
          {title}
        </Text>
        <Text style={styles.cardSubtitle}>
          {getCardDescription(id)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // ES6 template literals and object destructuring
  const getCardDescription = (cardId) => {
    const descriptions = {
      components: `Explore ${appStats.componentsCount}+ React Native components`,
      es6: `Learn ${appStats.es6Features} modern JavaScript features`,
      data: 'Async operations & state management',
      settings: 'Customize your app experience'
    };
    
    return descriptions[cardId] || 'Explore this feature';
  };

  // ES6 arrow function with destructuring
  const handleNavigation = (screenId) => {
    const routes = {
      components: 'ComponentGallery',
      es6: 'ES6Features',
      data: 'DataManagement',
      settings: 'Settings'
    };
    
    const routeName = routes[screenId];
    if (routeName) {
      navigation.navigate(routeName);
    } else {
      Alert.alert('Coming Soon', `${screenId} screen is under development`);
    }
  };

  // ES6 async/await in useEffect
  useEffect(() => {
    const initializeUser = async () => {
      try {
        // Simulate user data loading with ES6 features
        const mockUser = {
          id: 1,
          name: 'React Native Developer',
          email: 'developer@example.com',
          preferences: {
            theme: 'light',
            notifications: true,
            ...{} // Spread operator
          }
        };
        
        // ES6 destructuring assignment
        const { preferences, ...userInfo } = mockUser;
        setUser({ ...userInfo, ...preferences });
      } catch (error) {
        console.error('Error initializing user:', error);
      }
    };

    initializeUser();
  }, []); // Empty dependency array to run only once

  // ES6 template literals for dynamic styling
  const dynamicStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F8F9FA'
    },
    headerText: {
      color: theme === 'dark' ? '#FFFFFF' : '#333333'
    }
  };

  return (
    <ScrollView style={[styles.container, dynamicStyles.container]}>
      {/* Header Section with ES6 template literals */}
      <View style={styles.header}>
        <Text style={[styles.title, dynamicStyles.headerText]}>
          {/* ES6 template literal with expression */}
          {`Welcome to React Native ES6 Showcase! 🚀`}
        </Text>
        
        <Text style={[styles.subtitle, dynamicStyles.headerText]}>
          {/* Using ES6 function with destructuring */}
          {createWelcomeMessage({ 
            name: user?.name || 'Developer',
            timeOfDay: new Date().getHours() < 12 ? 'morning' : 'day'
          })}
        </Text>
      </View>

      {/* Stats Section demonstrating ES6 destructuring */}
      <View style={styles.statsContainer}>
        <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>App Statistics</Text>
        
        {/* ES6 destructuring in render */}
        {Object.entries(appStats).map(([key, value]) => {
          // ES6 template literals for dynamic content
          const displayKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          
          return (
            <View key={key} style={styles.statItem}>
              <Text style={styles.statLabel}>{displayKey}:</Text>
              <Text style={styles.statValue}>{value}</Text>
            </View>
          );
        })}
      </View>

      {/* Navigation Cards */}
      <View style={styles.navigationContainer}>
        <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>Explore Features</Text>
        
        {/* ES6 spread operator and map with destructuring */}
        <View style={styles.cardsGrid}>
          {[...navigationItems].map(renderNavigationCard)}
        </View>
      </View>

      {/* ES6 Features Preview */}
      <View style={styles.previewContainer}>
        <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>ES6 Features Demonstrated</Text>
        
        {/* ES6 array with template literals */}
        {[
          'Destructuring Assignment',
          'Template Literals',
          'Spread Operator',
          'Arrow Functions',
          'Default Parameters',
          'Object Shorthand',
          'Array Methods'
        ].map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <Ionicons name="checkmark-circle" size={20} color="#4ECDC4" />
            <Text style={[styles.featureText, dynamicStyles.headerText]}>
              {feature}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.8,
    lineHeight: 24,
  },
  statsContainer: {
    margin: 20,
    padding: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 15,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  statLabel: {
    fontSize: 16,
    color: '#666',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
  },
  navigationContainer: {
    margin: 20,
  },
  cardsGrid: {
    gap: 15,
  },
  navCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  previewContainer: {
    margin: 20,
    marginBottom: 40,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  featureText: {
    fontSize: 16,
    marginLeft: 10,
  },
});

export default HomeScreen;