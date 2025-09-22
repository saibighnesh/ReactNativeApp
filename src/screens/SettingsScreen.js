import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
  Modal,
  Dimensions
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAppContext } from '../context/AppContext';
import { stringMethods } from '../utils/es6Utils';

const { width } = Dimensions.get('window');

const SettingsScreen = ({ navigation }) => {
  // ES6 destructuring from context
  const { 
    theme, 
    setTheme, 
    settings, 
    updateSettings, 
    user, 
    setUser,
    resetState 
  } = useAppContext();
  
  // ES6 destructuring with default values for local state
  const [screenState, setScreenState] = useState({
    isLoading: false,
    ...{} // Spread operator demonstration
  });

  // ES6 destructuring assignment
  const {
    isLoading
  } = screenState;

  // ES6 arrow function with destructuring parameters
  const updateScreenState = (updates) => {
    setScreenState(prevState => ({
      ...prevState, // ES6 spread operator
      ...updates
    }));
  };



  // ES6 useEffect with async operations
  useEffect(() => {
    const initializeSettings = async () => {
      try {
        // Load user profile from AsyncStorage
        const savedProfile = await AsyncStorage.getItem('userProfile');
        if (savedProfile) {
          const parsedProfile = JSON.parse(savedProfile);
          setUser(parsedProfile);
        }
      } catch (error) {
        console.error('Error initializing settings:', error);
      }
    };

    initializeSettings();
  }, []); // ES6 empty dependency array

  // Settings sections using ES6 object structure
  const settingSections = [
    {
      title: 'Appearance',
      items: [
        {
          key: 'theme',
          title: 'Dark Mode',
          subtitle: 'Switch between light and dark themes',
          type: 'switch',
          value: theme === 'dark',
          onValueChange: (value) => setTheme(value ? 'dark' : 'light'),
          icon: theme === 'dark' ? 'moon' : 'sunny'
        }
      ]
    },
    {
      title: 'App Info',
      items: [
        {
          key: 'version',
          title: 'App Version',
          subtitle: 'React Native ES6 Showcase v1.0.0',
          type: 'info',
          icon: 'information-circle'
        },
        {
          key: 'features',
          title: 'Features Demonstrated',
          subtitle: '7 ES6 features • 12+ React Native components',
          type: 'info',
          icon: 'code-slash'
        }
      ]
    }
  ];

  // ES6 destructuring in render functions
  const renderSettingItem = ({ key, title, subtitle, type, value, onValueChange, onPress, icon, destructive }) => (
    <View key={key} style={styles.settingItem}>
      <View style={styles.settingIcon}>
        <Ionicons 
          name={icon} 
          size={24} 
          color={destructive ? '#FF6B6B' : theme === 'dark' ? '#FFFFFF' : '#007AFF'} 
        />
      </View>
      
      <View style={styles.settingContent}>
        <Text style={[
          styles.settingTitle,
          { color: theme === 'dark' ? '#FFFFFF' : '#333333' },
          destructive && { color: '#FF6B6B' }
        ]}>
          {title}
        </Text>
        <Text style={styles.settingSubtitle}>{subtitle}</Text>
      </View>
      
      <View style={styles.settingControl}>
        {type === 'switch' ? (
          <Switch
            value={value}
            onValueChange={onValueChange}
            trackColor={{ false: '#767577', true: '#81b0ff' }}
            thumbColor={value ? '#007AFF' : '#f4f3f4'}
          />
        ) : type === 'info' ? (
          <View style={styles.infoIndicator}>
            <Ionicons 
              name="information-circle-outline" 
              size={20} 
              color={theme === 'dark' ? '#888888' : '#CCC'} 
            />
          </View>
        ) : (
          <TouchableOpacity onPress={onPress} disabled={isLoading}>
            <Ionicons 
              name="chevron-forward" 
              size={20} 
              color={theme === 'dark' ? '#FFFFFF' : '#CCC'} 
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  // ES6 template literals for dynamic styling
  const dynamicStyles = {
    container: {
      backgroundColor: theme === 'dark' ? '#1A1A1A' : '#F8F9FA'
    },
    headerText: {
      color: theme === 'dark' ? '#FFFFFF' : '#333333'
    },
    modalContent: {
      backgroundColor: theme === 'dark' ? '#2D2D2D' : '#FFFFFF'
    }
  };

  return (
    <View style={[styles.container, dynamicStyles.container]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, dynamicStyles.headerText]}>
          Settings & Preferences
        </Text>
        <Text style={styles.subtitle}>
          {/* ES6 template literal with user data */}
          {`Customize your app experience, ${user?.name?.split(' ')[0] || 'User'}!`}
        </Text>
      </View>

      {/* Settings List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* ES6 array methods with destructuring */}
        {settingSections.map(({ title, items }, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>
              {title}
            </Text>
            
            <View style={styles.sectionContent}>
              {/* ES6 spread operator to pass all props */}
              {items.map(item => renderSettingItem({ ...item }))}
            </View>
          </View>
        ))}

        {/* App Information */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, dynamicStyles.headerText]}>
            About This App
          </Text>
          
          <View style={styles.sectionContent}>
            <View style={styles.aboutItem}>
              <Text style={[styles.aboutTitle, dynamicStyles.headerText]}>
                React Native ES6 Showcase
              </Text>
              <Text style={styles.aboutDescription}>
                This app demonstrates modern ES6 JavaScript features integrated with React Native components. 
                Perfect for learning and reference!
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>


    </View>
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
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    marginHorizontal: 20,
  },
  sectionContent: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingIcon: {
    width: 40,
    alignItems: 'center',
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  settingControl: {
    marginLeft: 12,
  },
  infoIndicator: {
    padding: 4,
  },
  aboutItem: {
    padding: 16,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  aboutDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },

});

export default SettingsScreen;